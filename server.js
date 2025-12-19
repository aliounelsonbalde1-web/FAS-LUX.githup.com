const express = require('express');
const mysql = require('mysql2');
const bodyParser = require('body-parser');
const cors = require('cors');

const app = express();
app.use(cors());
app.use(bodyParser.json());

// --- Connexion MySQL ---
const db = mysql.createConnection({
  host: 'localhost',
  user: 'root',      // ton utilisateur MySQL
  password: '',      // ton mot de passe MySQL
  database: 'fastfood'
});

db.connect(err => {
  if (err) throw err;
  console.log('✅ MySQL connecté !');
});

// --- Route pour recevoir les commandes ---
app.post('/api/commandes', (req, res) => {
  const { nom_client, telephone, adresse, cni, quantite, commande } = req.body;


  const sql = 'INSERT INTO commandes (nom_client, telephone, adresse, cni, quantite, commande) VALUES (?, ?, ?, ?, ?, ?)';
  db.query(sql, [nom_client, telephone, adresse, cni, quantite, commande], (err, result) => {
    if (err) {
      console.error('❌ Erreur SQL :', err);
      return res.status(500).json({ message: "Erreur lors de l'enregistrement de la commande." });
    }

    // --- Message WhatsApp (lien wa.me) ---
    const whatsappMsg = `Bonjour, nouvelle commande !\nNom: ${nom_client}\nTéléphone: ${telephone}\nAdresse: ${adresse}\nCommande: ${commande}\nQuantité: ${quantite}`;
    const phone = '221784650479';
    console.log(`📱 Lien WhatsApp à ouvrir : https://wa.me/${phone}?text=${encodeURIComponent(whatsappMsg)}`);

    res.json({ message: '✅ Commande enregistrée avec succès !' });
  });
});

app.listen(3000, () => console.log('🚀 Serveur Node.js démarré sur http://localhost:3000'));
