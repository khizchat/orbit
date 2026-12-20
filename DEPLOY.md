# ORBIT: Firebase setup and deploy

## One-time setup
1. Install Node.js 18+ from https://nodejs.org
2. Install the Firebase tool:
       npm install -g firebase-tools
3. Sign in:
       firebase login
4. Open `.firebaserc` and replace YOUR-FIREBASE-PROJECT-ID with your project id
   (Firebase Console > Project settings > General > Project ID).
5. Copy your other app files into `public/` next to index.html:
   manifest.webmanifest, sw.js, icon-192.png (and any other icons you use).

## Deploy
Rules only (do this first, it is what makes chats and City Rooms work):
    firebase deploy --only firestore:rules

Website only:
    firebase deploy --only hosting

Everything:
    firebase deploy

## Console settings to check
- Authentication > Sign-in method: "Email/Password" must be enabled
  (ORBIT turns each User ID into id@orbit-id.app).
- Firestore Database: must exist (Native mode).
- Authentication > Settings > Authorized domains: add your hosting domain
  (yourproject.web.app is added automatically).

## How a message travels
1. You press send. The text is encrypted in your browser (AES-GCM, keys from ECDH).
2. The chat summary (chats/{you__them}) and the message (chats/{id}/msgs) are written at the same time.
3. Your own inbox updates immediately from the local write.
4. The other person's app listens to `chats where m array-contains their id`,
   so the chat appears in their inbox the moment the server accepts the write.
   Their open chat listens to `chats/{id}/msgs` and shows the message live.

## Quick test
Open the app in two browsers (or one normal + one private window), log in as two
different User IDs, send from A to B. B's inbox should show the chat within about a second.
If you see "Server blocked the message (Firestore rules)", the rules were not deployed.
