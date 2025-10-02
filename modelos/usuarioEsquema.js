const { Schema, model } = require('mongoose'); 


// Definir el esquema de Usuario 

const usuarioSchema = new Schema({ 

  nombre:      { type: String, required: true },               // Nombre del usuario, campo obligatorio (required) 

  email:       { type: String, required: true, unique: true }, // Email único y obligatorio 

  clave:       { type: String, required: true },               // Contraseña (almacenaremos un hash, no el texto plano) 


}); 

// Crear el modelo Usuario basado en el esquema 

module.exports= model('Usuario', usuarioSchema); 
