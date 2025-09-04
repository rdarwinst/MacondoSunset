document.addEventListener('DOMContentLoaded', function () {
    eventListeners();
    removerPreloads();
    generarCarrusel();

});

function eventListeners() {
    const tipoContacto = document.querySelectorAll('input[name="tipoContacto"]');

    tipoContacto.forEach(input => input.addEventListener('click', mostrarMetodosContacto));
}

function mostrarMetodosContacto(e) {
    const contactoDiv = document.querySelector('#contacto');
    if (e.target.value === 'telefono') {
        contactoDiv.innerHTML = `
            <div class="mb-1">
                <label for="telefono" class="form-label text-white">Teléfono</label>
                <input type="tel" name="telefono" id="telefono" class="form-control" placeholder="Escribe un número de contacto.">
            </div>
            <p class="mb-1 text-white">Elije la fecha y hora para llamarte</p>
            <div class="mb-1">
                <label for="fecha" class="form-label text-white">Fecha</label>
                <input type="date" name="fecha" id="fecha" class="form-control">
            </div>
            <div class="mb-1">
                <label for="hora" class="form-label text-white">Hora</label>
                <input type="time" name="hora" id="hora" class="form-control">
            </div>            
        `;
    } else if (e.target.value === 'email') {
        contactoDiv.innerHTML = `
            <div class="mb-1">
                <label for="email" class="form-label text-white">Correo Electrónico</label>
                <input type="email" name="email" id="email" class="form-control"
                    placeholder="Escribe tu correo electrónico.">
            </div>        
        `;
    } else if (e.target.value === 'whatsapp') {
        contactoDiv.innerHTML = `
            <div class="mb-1">
                <label for="whatsapp" class="form-label text-white">WhatsApp</label>
                <input type="tel" name="whatsapp" id="whatsapp" class="form-control" placeholder="Ingresa tu número de WhatsApp">
            </div>            
        `
    }
}

function generarCarrusel() {
    const totalImagenes = 42;
    const contenedor = document.querySelector('#carousel-container');

    for (let i = 1; i <= totalImagenes; i++) {
        const item = document.createElement("DIV");
        item.classList.add('carousel-item');
        if (i === 1) item.classList.add('active');

        item.innerHTML = `                
            <img loading="lazy" fetchpriority="low" src="/build/img/landing/${i}.avif"  alt="Imagen galería ${i}" class="d-block w-100">                 
        `;

        contenedor.appendChild(item);
    }

}

function removerPreloads() {
    if(document.documentElement.classList.contains('webp')) {
        document.querySelector('.preload-png').remove();
    }else {
        document.querySelector('.preload-webp').remove();
    }
}