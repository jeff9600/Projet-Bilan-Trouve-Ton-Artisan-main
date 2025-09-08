# DevoirTrouveTonArtisan

This project was generated using [Angular CLI](https://github.com/angular/angular-cli) version 19.2.4.

# DevoirTrouveTonArtisan

This project was generated using [Angular CLI](https://github.com/angular/angular-cli) version 19.2.4.

## Prérequis

Avant de lancer ce projet, assurez-vous d'avoir les éléments suivants installés sur votre machine :

- **Node.js** (version recommandée : >= 14.x)  
  [Télécharger Node.js](https://nodejs.org/)

- **npm** (inclus avec Node.js) ou **yarn** (optionnel)

- **Angular CLI** (si projet Angular)  
  ```bash
  npm install -g @angular/cli

- Un éditeur de code (par exemple Visual Studio Code)

- **MailDev**
    ```bash
    npm install -g maildev

### Installation

- Cloner le projet
    git clone <url-du-projet>

- Installer les dépendances
    npm install

- ou
    yarn install

#### Lancement du projet

    1. Démarrer MailDev dans un terminal (interface web sur http://localhost:1080) :

        bash
        
        maildev

    2.Lancer le serveur Node.js qui gère l’envoi des emails (dans un autre terminal) :

        bash

        node server.js

    3. Lancer l’application Angular (dans un autre terminal) :

        bash

        ng serve ou ng serve --open (pour ouvrir directement dans votre navigateur le projet)

        Votre projet s'ouvrira à l'adresse 'http://localhost:4200/'

    4. Tester l’envoi des emails

        Avec MailDev en écoute, les emails envoyés depuis le projet seront interceptés et visibles dans l’interface web à l’adresse :
        http://localhost:1080