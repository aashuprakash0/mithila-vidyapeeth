# Firebase setup for the Holy Mithila school website

The admin portal is designed to publish changes to every visitor. It needs a Firebase project; a static HTML page alone cannot securely authenticate administrators or host shared uploads.

## One-time setup
1. Create a project at https://console.firebase.google.com/.
2. Add a Web App and copy its Firebase configuration into `firebase-config.js`. Replace every `YOUR_...` placeholder. Never add a service-account private key here.
3. In Firebase Authentication, enable **Email/Password** and create the school's admin account. There is intentionally no public sign-up page.
4. In `firestore.rules` and `storage.rules`, replace `REPLACE_WITH_ADMIN_EMAIL` with the exact admin email. Publish both rule sets in Firebase Console.
5. Create a Firestore database and enable Firebase Storage.
6. Deploy the site folder to Vercel. Keep `firebase-config.js`, `admin.js`, `site-content.js`, the rules files and all assets in the same project.
7. Open `/admin.html`, sign in with the admin account, enter the principal/admission/timetable details and upload images/PDFs.

## What the admin can change
- Principal's name, message and photograph
- Current admission dates and fee summary
- Timetable title, description and timetable PDF
- School logo, homepage hero, about-section and gallery photos
- Fee structure PDF

Updates are saved to Firestore and uploaded files to Firebase Storage. The public homepage listens for updates and refreshes the relevant content automatically.

## Security
- Replace the placeholder admin email in **both** rules files before publishing.
- Do not create public admin accounts. Create only trusted staff accounts.
- Keep Firestore and Storage rules restricted to the exact admin email.
- Use a strong unique password and enable multi-factor authentication in Firebase where available.
- Firebase web config is public client configuration; security comes from Authentication and the published rules, not hiding the API key.

## Still required from the school
The school must provide and verify the principal's actual name/photo/message, current admission dates, and approved fee details. These have not been invented in this starter content.
