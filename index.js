const express = require('express');
const mongoose = require('mongoose');
const path = require('path');

// Importar rutas
const rutasUsuario = require('./rutas/rutasUsuario');
const rutasNoticia = require('./rutas/rutasNoticia');

// URI de conexión a MongoDB Atlas
const mongoURI = "mongodb+srv://Vero_Madriz:ayumuCh4nh1@cluster0.l5dabif.mongodb.net/?retryWrites=true&w=majority&appName=Cluster0";

// Conectar a MongoDB Atlas
mongoose.connect(mongoURI)
  .then(() => console.log('✅ Conectado a MongoDB Atlas'))
  .catch(err => console.error('❌ Error de conexión:', err));

const app = express();

// Middleware
app.use(express.json());
app.use(express.static(path.join(__dirname, 'public')));

// Rutas
app.use('/api/Usuarios', rutasUsuario);
app.use('/api/Noticias', rutasNoticia);

// Rutas HTML
app.get('/camiseta', (req, res) => {
  res.sendFile(path.join(__dirname, 'public', 'noticias.html'));
});

app.get('/registro', (req, res) => {
  res.sendFile(path.join(__dirname, 'public', 'registro.html'));
});

app.get('/login', (req, res) => {
  res.sendFile(path.join(__dirname, 'public', 'login.html'));
});

// Puerto
const PORT = process.env.PORT || 3000;
app.listen(PORT, () => {
  console.log(`Servidor API escuchando en http://localhost:${PORT}`);
});
