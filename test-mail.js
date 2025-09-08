const nodemailer = require('nodemailer'); // Importation de Nodemailer

// Création d’un transporteur configuré pour MailDev (serveur SMTP local)
const transporter = nodemailer.createTransport({
  host: 'localhost', // Adresse du serveur SMTP (MailDev)
  port: 1025, // Port par défaut de MailDev
  secure: false, // Pas de chiffrement SSL (MailDev ne le nécessite pas)
});

// Envoi d’un email de test
transporter.sendMail({
  from: 'test@test.com',
  to: 'test@example.com',
  subject: 'Hello MailDev',
  text: 'Ceci est un test MailDev'
}, (err, info) => {
  if (err) {
    console.error('Erreur test MailDev', err); // Affiche l’erreur si échec
  } else {
    console.log('Mail envoyé !', info); // Confirmation de l’envoi
  }
});
