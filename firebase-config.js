rules_version = '2';
service cloud.firestore {
  match /databases/{database}/documents {
    function signedIn() { return request.auth != null && request.auth.token.email != null; }
    function banned() { return exists(/databases/$(database)/documents/meta/bans) && get(/databases/$(database)/documents/meta/bans).data.ids.get(uid(), false) == true; }
    function uid() { return request.auth.token.email.split('@')[0]; }

    // Verified badges: everyone signed in can read, only the owner can change
    match /meta/verified {
      allow read: if signedIn();
      allow write: if signedIn() && uid() == 'khizar1';
    }
    // Suspended accounts + owner announcements
    match /meta/bans {
      allow read: if signedIn();
      allow write: if signedIn() && uid() == 'khizar1';
    }
    match /meta/announce {
      allow read: if signedIn();
      allow write: if signedIn() && uid() == 'khizar1';
    }
    // Typing indicator: only the typer writes their own doc, only the target reads it
    match /typing/{u} {
      allow read: if signedIn() && resource.data.to == uid();
      allow create, update: if signedIn() && uid() == u && request.resource.data.to is string;
      allow delete: if signedIn() && uid() == u;
    }
    // Private key vault: only the owner
    match /vault/{u} {
      allow read, write: if signedIn() && uid() == u;
    }
    // Profiles: any signed-in user can search, only the owner edits
    match /profiles/{u} {
      allow read: if signedIn();
      allow write: if signedIn() && uid() == u;
    }
    // Chats, messages and encrypted file chunks: only the two members
    match /chats/{c} {
      allow read: if signedIn() && uid() in resource.data.m;
      allow create: if signedIn() && !banned() && uid() in request.resource.data.m
        && request.resource.data.m.size() == 2
        && c.split('__').hasAll(request.resource.data.m);
      allow update: if signedIn() && uid() in resource.data.m
        && request.resource.data.m == resource.data.m;
      match /msgs/{m} {
        allow read: if signedIn() && uid() in c.split('__');
        allow create: if signedIn() && !banned() && uid() in c.split('__') && request.resource.data.f == uid();
        allow update, delete: if signedIn() && uid() in c.split('__');
      }
      match /files/{f} {
        allow read, delete: if signedIn() && uid() in c.split('__');
        allow create: if signedIn() && uid() in c.split('__') && request.resource.data.f == uid();
      }
    }
    // Voice / video call signalling
    match /calls/{c} {
      allow read: if signedIn() && (resource.data.to == uid() || resource.data.from == uid());
      allow create: if signedIn() && request.resource.data.from == uid()
        && c.split('__').hasAll([request.resource.data.from, request.resource.data.to]);
      allow update: if signedIn() && (resource.data.to == uid() || resource.data.from == uid());
      match /ice/{i} {
        allow read, create, delete: if signedIn() && uid() in c.split('__');
      }
    }
    // Status stories (24h). Visible to the owner and listed viewers only.
    match /statuses/{s} {
      allow read: if signedIn() && (resource.data.o == uid() || uid() in resource.data.v);
      allow create: if signedIn() && request.resource.data.o == uid();
      allow delete: if signedIn() && resource.data.o == uid();
      allow update: if signedIn() && (resource.data.o == uid()
        || (uid() in resource.data.v
            && request.resource.data.diff(resource.data).affectedKeys().hasOnly(['sb'])));
    }
  }
}
