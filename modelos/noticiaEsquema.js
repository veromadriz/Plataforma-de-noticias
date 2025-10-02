const mongoose = require('mongoose');

const noticiaSchema = new mongoose.Schema({
  titulo: {
    type: String,
    required: true
  },
  contenido: {
    type: String,
    required: true
  },
  imagen: {
    type: String,
    required: true
  },
  fechaCreacion: {
    type: Date,
    required: true
  }
});

module.exports = mongoose.model('Noticia', noticiaSchema);
