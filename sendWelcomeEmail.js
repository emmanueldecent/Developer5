// This example uses Firebase Cloud Functions and SendGrid for sending welcome emails.
// 1. Install dependencies in your functions directory: 
//    npm install firebase-functions firebase-admin @sendgrid/mail
// 2. Set your SendGrid API key in Firebase environment config:
//    firebase functions:config:set sendgrid.key="YOUR_SENDGRID_API_KEY"
// 3. Deploy your function with: firebase deploy --only functions

const functions = require('firebase-functions');
const admin = require('firebase-admin');
const sgMail = require('@sendgrid/mail');

admin.initializeApp();

const SENDGRID_API_KEY = functions.config().sendgrid.key;
sgMail.setApiKey(SENDGRID_API_KEY);

exports.sendWelcomeEmail = functions.auth.user().onCreate((user) => {
  const msg = {
    to: user.email,
    from: {
      email: 'noreply@yourdomain.com', // Use a verified sender
      name: 'DevClass Team'
    },
    subject: 'Welcome to DevClass!',
    html: `
      <h2>Hi ${user.displayName || user.email.split('@')[0]},</h2>
      <p>Welcome to <strong>DevClass</strong>! 🎉</p>
      <p>We're excited to have you onboard. Get started with your first lesson <a href="https://yourdomain.com/lessons.html">here</a>.</p>
      <br>
      <p>Happy coding!<br>
      The DevClass Team</p>
    `
  };
  return sgMail.send(msg)
    .then(() => console.log('Welcome email sent to:', user.email))
    .catch(err => console.error('SendGrid error:', err.toString()));
});