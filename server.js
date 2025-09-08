// Importation des modules nécessaires
const express = require('express');
const cors = require('cors');
const nodemailer = require('nodemailer');


const app = express();  // Création de l'application Express
app.use(cors());  // Activation du CORS pour autoriser les requêtes externes (ex : Angular)
app.use(express.json());  // Pour lire les données JSON dans les requêtes POST

app.get('/', (req, res) => {  // Route de test pour vérifier que le serveur fonctionne
  res.send('Serveur OK');
});

// Nodemailer configuré pour MailDev (SMTP local)
const transporter = nodemailer.createTransport({
  host: 'localhost',
  port: 1025,
  secure: false,
});

// Route POST pour envoyer un email
app.post('/api/send-email', (req, res) => {
  const { email, message, artisanName } = req.body;
  if (!email || !message) return res.status(400).send('Email et message requis'); // Vérifie que l'email et le message sont présents

  // Définition du contenu de l'email
  const mailOptions = {
    from: email, // Email de l'expéditeur
    to: 'test@example.com', // Email du destinataire (fixe pour test)
    subject: `Message pour ${artisanName || 'artisan'}`, // Sujet personnalisé
    text: message, // Contenu du message
  };

  // Envoi de l'email via le transporteur configuré
  transporter.sendMail(mailOptions, (err) => {
    if (err) {
      console.error('Erreur mail:', err);
      return res.status(500).send('Erreur envoi mail');
    }
    res.send({ success: true }); // Réponse OK si tout s’est bien passé
  });
});

// Démarrage du serveur sur le port 3000
const PORT = 3000;
app.listen(PORT, () => console.log(`Backend démarré sur http://localhost:${PORT}`));