# ORBIT PWA + Firebase — Setup

## 1. Firebase project
1. https://console.firebase.google.com → **Add project**.
2. **Build → Firestore Database → Create database** (production mode, apni nearest region).
3. **Build → Authentication → Get started → Sign-in method → Anonymous → Enable**.
4. **Project settings (gear) → Your apps → Web (`</>`)** → app register karein → jo `firebaseConfig` mile
   usay `public/firebase-config.js` mein paste karein.

## 2. Rules + Hosting deploy
```bash
npm i -g firebase-tools
firebase login
firebase init        # Firestore + Hosting select karein, existing files overwrite NA karein
firebase deploy
```
(`firebase.json` aur `firestore.rules` pehle se ready hain; `firebase init` mein project select karna kafi hai.)

Deploy ke baad `https://<project-id>.web.app` par app live hogi (HTTPS zaroori hai PWA ke liye).

## 3. Install
- Android/Chrome: login screen par **Install ORBIT app** button ya browser menu → Install app.
- iPhone/Safari: Share → **Add to Home Screen**.

## Local test
```bash
cd public && python3 -m http.server 8080   # http://localhost:8080 (localhost par SW chalta hai)
```
