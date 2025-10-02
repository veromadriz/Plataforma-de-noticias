const Noticia = require('../modelos/noticiaEsquema');

// Crear una noticia nueva
exports.crearNoticia = async (req, res) => {
  try {
    const { nombre, titulo, imagen } = req.body;

    if (!nombre || !titulo || !imagen) {
      return res.status(400).json({ error: 'Todos los campos son obligatorios' });
    }

    const nuevaNoticia = new Noticia({ nombre, titulo, imagen });
    await nuevaNoticia.save();

    res.status(201).json({ mensaje: ' ¡Noticia añadida!', noticia: nuevaNoticia });

  } catch (error) {
    console.error('No se pudo crear la noticia', error);
    res.status(500).json({ error: 'Error en el servidor' });
  }
};

// Obtener todas las noticias
exports.obtenerNoticias = async (req, res) => {
  try {
    const noticias = await Noticia.find().sort({ fechaCreacion: -1 });
    res.json(noticias);
  } catch (error) {
    console.error('Error al cargar las noticias', error);
    res.status(500).json({ error: 'Error en el servidor' });
  }
};

// Obtener una noticia por ID
exports.obtenerNoticiaPorId = async (req, res) => {
  try {
    const noticia = await Noticia.findById(req.params.id);

    if (!noticia) {
      return res.status(404).json({ error: 'Noticia no encontrada' });
    }

    res.json(noticia);
  } catch (error) {
    console.error('Error al cargar la noticia', error);
    res.status(500).json({ error: 'Error en el servidor' });
  }
};

// Actualizar noticia
exports.actualizarNoticia = async (req, res) => {
  try {
    const { nombre, titulo, imagen } = req.body;

    const noticiaActualizada = await Noticia.findByIdAndUpdate(
      req.params.id,
      { nombre, titulo, imagen },
      { new: true, runValidators: true }
    );

    if (!noticiaActualizada) {
      return res.status(404).json({ error: 'Noticia no encontrada' });
    }

    res.json({ mensaje: 'Se actualizó la noticia', noticia: noticiaActualizada });
  } catch (error) {
    console.error('No se pudo actualizar la noticia', error);
    res.status(500).json({ error: 'Error en el servidor' });
  }
};

// Eliminar una noticia
exports.eliminarNoticia = async (req, res) => {
  try {
    const noticia = await Noticia.findByIdAndDelete(req.params.id);

    if (!noticia) {
      return res.status(404).json({ error: 'Noticia no encontrada' });
    }

    res.json({ mensaje: '¡Se creó la noticia! ' });
  } catch (error) {
    console.error(' No se pudo eliminar la noticia:', error);
    res.status(500).json({ error: 'Error en el servidor' });
  }
};

// Crear una noticia nueva (basado en links de imagen)
exports.crearNoticia = async (req, res) => {
  try {
    const { titulo, fechaCreacion, contenido, imagen } = req.body;

    if (!titulo || !fechaCreacion || !contenido || !imagen) {
      return res.status(400).json({ error: "Todos los campos son obligatorios" });
    }

    const nuevaNoticia = new Noticia({
      titulo,
      fechaCreacion,
      contenido,
      imagen
    });

    await nuevaNoticia.save();

    res.status(201).json({ mensaje: "¡Noticia añadida!", noticia: nuevaNoticia });
  } catch (error) {
    console.error("No se pudo crear la noticia", error);
    res.status(500).json({ error: "Error en el servidor" });
  }
};
