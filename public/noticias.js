document.addEventListener('DOMContentLoaded', () => {
  const form = document.getElementById('formNoticia');
  const listaNoticias = document.getElementById('listaNoticias');

  // 🔹 Función para cargar noticias desde el backend
  async function cargarNoticias() {
    try {
      const res = await fetch('/api/noticias'); // 👈 ojo, en minúscula si tu backend lo tiene así
      const data = await res.json();

      listaNoticias.innerHTML = '';

      if (!data.length) {
        listaNoticias.innerHTML = '<p>No hay noticias publicadas.</p>';
        return;
      }

      data.forEach(noticia => {
        const div = document.createElement('div');
        div.classList.add('noticia-card'); // usa la clase del CSS grid (5 por fila)

        div.innerHTML = `
          <h3>${noticia.titulo}</h3>
          <p class="fecha"><strong>Fecha:</strong> 
            ${new Date(noticia.fechaCreacion).toLocaleDateString()}
          </p>
          <p>${noticia.contenido}</p>
          ${noticia.imagen ? `<img src="${noticia.imagen}" alt="${noticia.titulo}">` : ''}
        `;

        listaNoticias.appendChild(div);
      });
    } catch (err) {
      console.error('Error al cargar noticias:', err);
    }
  }

  // 🔹 Cargar noticias al iniciar
  cargarNoticias();

  // 🔹 Manejo del formulario de nueva noticia
  form.addEventListener('submit', async (e) => {
    e.preventDefault();

    const nuevaNoticia = {
      titulo: document.getElementById('titulo').value.trim(),
      fechaCreacion: document.getElementById('fecha').value,
      contenido: document.getElementById('contenido').value.trim(),
      imagen: document.getElementById('imagen').value.trim()
    };

    try {
      const res = await fetch('/api/noticias', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(nuevaNoticia)
      });

      if (!res.ok) throw new Error('Error en la respuesta del servidor');

      await res.json();

      form.reset();
      document.getElementById('popupNoticia').style.display = 'none'; // 👈 cerrar popup después de publicar
      cargarNoticias();
    } catch (err) {
      console.error('Error al publicar noticia:', err);
      alert('No se pudo publicar la noticia. Revisa la consola para más detalles.');
    }
  });
});
