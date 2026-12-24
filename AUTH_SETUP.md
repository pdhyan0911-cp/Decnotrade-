# Decnotrade account login setup

The login interface and Firebase Authentication/Cloud Firestore integration are committed, including provider sign-in, email account creation and 48-hour guest mode. A Firebase web-app configuration is already present in `firebase-config.js`. This does not prove that every provider is enabled, the deployed domain is authorized, Firestore is active, or the production security rules have been published. Verify the live Firebase project before relying on account or cloud-sync features.

## 1. Create and configure Firebase

1. Open https://console.firebase.google.com/ and create a Firebase project.
2. In Project settings, register a **Web app** and copy its web configuration.
3. Open **Authentication → Sign-in method** and enable:
   - Email/Password
   - Google
   - Facebook (requires a Meta developer app and its App ID/App Secret in Firebase provider settings)
   - GitHub (requires a GitHub OAuth app and its Client ID/Client Secret in Firebase provider settings)
4. In **Authentication → Settings → Authorized domains**, add your deployed Vercel hostname (for example, `decnotrade.vercel.app`) and any custom domain you use.
5. Open **Firestore Database** and create a database.
6. Review the existing values in `firebase-config.js` and confirm that they belong to the intended Firebase web app. Do not add service-account keys, private API secrets or OAuth client secrets to this file. Firebase web-app configuration is public client configuration, not a substitute for security rules.
7. Publish the security rules in `firestore.rules` using Firebase Console → Firestore Database → Rules. They restrict each user's workspace document to that signed-in user.

## 2. Deploy and test

After verifying the Firebase web config and publishing the Firestore rules, test account creation, email sign-in, each enabled provider, sign-out, guest expiry and data restore on a second browser/device. Each OAuth provider must be enabled and correctly configured in its provider settings; the presence of a button does not prove that provider is ready.

## Guest and privacy behavior

- Guest mode is intended to last 48 hours on the same browser/device. After expiry, the UI asks the visitor to sign in or create an account.
- Guest workspace data is merged into the signed-in account's Firestore workspace when the user signs in while guest access is still active.
- The guest timer is browser-side and is not tamper-proof; a static website cannot securely enforce time limits against someone who clears browser storage.
- The application writes cloud workspace data under the authenticated Firebase user ID in the `users/{userId}` collection. The included Firestore rules must be reviewed and published in the intended Firebase project; a rules file in GitHub does not automatically deploy those rules.
- Firebase web config is designed to be public. Never commit Firebase service-account credentials, private API secrets, or OAuth client secrets to this repository.

## OTP / two-step verification

- Google sign-in redirects to Google's own secure sign-in page. Google decides whether to ask for a password, passkey, authenticator prompt or one-time code based on the Google account's security settings. Decnotrade must never imitate Google's password or OTP screen or collect a Google OTP.
- If you require a second verification step for every Decnotrade account, configure Firebase Authentication with Identity Platform multi-factor authentication and enable phone SMS MFA. Phone MFA needs a real phone number, SMS delivery, reCAPTCHA/anti-abuse controls, and project billing/limits may apply.
- Do not add a homemade OTP field that accepts any code. It would look like verification but would not verify anyone. The current code sends users through real provider sign-in and opens the workspace after Firebase confirms the signed-in account; MFA enforcement must be enabled in Firebase for a mandatory second factor.
- After provider setup, verify the whole flow on the deployed domain: select a provider → finish the provider's real sign-in/verification → return to Decnotrade → confirm the workspace opens. Do not test using private OAuth secrets committed to the repository.
