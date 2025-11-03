<<<<<<< HEAD

    function quitarResaltar(elemento) {
    elemento.style.transform = "translateY(0)";
    elemento.style.boxShadow = "none";
    }

    // Función para capturar cambios en inputs
    function capturarCambio(input) {
    console.log(`Campo cambiado: ${input.id} → ${input.value}`);
    }

    // Validar y mostrar mensaje del formulario
    function enviarFormulario(event) {
    event.preventDefault();
    const nombre = document.getElementById("nombre").value.trim();
    const mensaje = document.getElementById("mensaje").value.trim();
    const respuesta = document.getElementById("respuestaForm");

    if (nombre && mensaje) {
        respuesta.innerHTML = `<div class="alert alert-success mt-3">Gracias ${nombre}, tu mensaje ha sido enviado correctamente.</div>`;
        event.target.reset();
    } else {
        respuesta.innerHTML = `<div class="alert alert-danger mt-3">Por favor completa todos los campos.</div>`;
    }
    }


    document.querySelector(".html").style.width = "45%";


        navLinks.forEach(link => {
        link.addEventListener('click', () => {
        const collapseEl = document.getElementById('navbarNav');
        if (!collapseEl) return;
        // Si Bootstrap está cargado, utiliza su API para cerrar el collapse
        try {
            const bsCollapse = bootstrap.Collapse.getInstance(collapseEl) || new bootstrap.Collapse(collapseEl);
            bsCollapse.hide();
        } catch (e) {
            // fallback: remover la clase 'show' si existe
            collapseEl.classList.remove('show');
        }
        });
    });

=======
// Función para resaltar tarjetas
function resaltar(elemento) {
  elemento.style.transform = "translateY(-5px)";
  elemento.style.boxShadow = "0 10px 25px rgba(214,51,132,0.15)";
}
function quitarResaltar(elemento) {
  elemento.style.transform = "translateY(0)";
  elemento.style.boxShadow = "none";
}

// Función para capturar cambios en inputs
function capturarCambio(input) {
  console.log(`Campo cambiado: ${input.id} → ${input.value}`);
}

// Validar y mostrar mensaje del formulario
function enviarFormulario(event) {
  event.preventDefault();
  const nombre = document.getElementById("nombre").value.trim();
  const mensaje = document.getElementById("mensaje").value.trim();
  const respuesta = document.getElementById("respuestaForm");

  if (nombre && mensaje) {
    respuesta.innerHTML = `<div class="alert alert-success mt-3">Gracias ${nombre}, tu mensaje ha sido enviado correctamente.</div>`;
    event.target.reset();
  } else {
    respuesta.innerHTML = `<div class="alert alert-danger mt-3">Por favor completa todos los campos.</div>`;
  }
}


document.querySelector(".html").style.width = "45%";
>>>>>>> 45e7c40ba6f2e3d65d59e141990d6d8d16d77a44
