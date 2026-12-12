/* ================================
   TAMAÑO DE LA TARTA
================================ */

const opcionesTamaño = document.querySelectorAll(
    'input[name="tamaño"]'
);

const resumenTamaño = document.querySelector('#resumen-tamaño');

opcionesTamaño.forEach(function (opcion) {
    opcion.addEventListener('change', function () {
        const tarjeta = opcion.closest('.option-card');

        if (!tarjeta) return;

        const nombreTamaño = tarjeta.querySelector('span strong');

        if (nombreTamaño && resumenTamaño) {
            resumenTamaño.textContent = nombreTamaño.textContent.trim();
        }
    });
});


/* ================================
   BIZCOCHO
================================ */

const opcionesBizcocho = document.querySelectorAll(
    'input[name="bizcocho"]'
);

const resumenBizcocho = document.querySelector('#resumen-bizcocho');

opcionesBizcocho.forEach(function (opcion) {
    opcion.addEventListener('change', function () {
        const texto = opcion.parentElement.querySelector('span');

        if (texto && resumenBizcocho) {
            resumenBizcocho.textContent = texto.textContent.trim();
        }
    });
});


/* ================================
   RELLENO
================================ */

const opcionesRelleno = document.querySelectorAll(
    'input[name="relleno"]'
);

const resumenRelleno = document.querySelector('#resumen-relleno');

opcionesRelleno.forEach(function (opcion) {
    opcion.addEventListener('change', function () {
        const texto = opcion.parentElement.querySelector('span');

        if (texto && resumenRelleno) {
            resumenRelleno.textContent = texto.textContent.trim();
        }
    });
});


/* ================================
   OCASIÓN
================================ */

const opcionesOcasion = document.querySelectorAll(
    'input[name="ocasión"]'
);

const resumenOcasion = document.querySelector('#resumen-ocasion');

opcionesOcasion.forEach(function (opcion) {
    opcion.addEventListener('change', function () {
        const texto = opcion.parentElement.querySelector('span');

        if (texto && resumenOcasion) {
            resumenOcasion.textContent = texto.textContent.trim();
        }
    });
});


/* ================================
   BOTÓN DE PEDIDO
   ENVÍO POR WHATSAPP
================================ */

const botonPedido = document.querySelector('#btn-pedido');

if (botonPedido) {
    botonPedido.addEventListener('click', function (evento) {
        evento.preventDefault();

        // Comprobar que se han seleccionado las opciones.
        const tamañoElemento = document.querySelector(
            'input[name="tamaño"]:checked'
        );

        const bizcochoElemento = document.querySelector(
            'input[name="bizcocho"]:checked'
        );

        const rellenoElemento = document.querySelector(
            'input[name="relleno"]:checked'
        );

        const ocasionElemento = document.querySelector(
            'input[name="ocasión"]:checked'
        );

        if (
            !tamañoElemento ||
            !bizcochoElemento ||
            !rellenoElemento ||
            !ocasionElemento
        ) {
            alert('Por favor, selecciona todas las opciones de tu tarta.');
            return;
        }

        // Obtener los datos de las opciones seleccionadas.
        const tarjetaTamaño = tamañoElemento.closest('.option-card');

        const nombreTamaño = tarjetaTamaño.querySelector('span strong');
        const porcionesElemento = tarjetaTamaño.querySelector('span small');

        const tamaño = nombreTamaño
            ? nombreTamaño.textContent.trim()
            : '';

        const porciones = porcionesElemento
            ? porcionesElemento.textContent.trim()
            : 'No especificadas';

        const bizcocho = bizcochoElemento.parentElement
            .querySelector('span').textContent.trim();

        const relleno = rellenoElemento.parentElement
            .querySelector('span').textContent.trim();

        const ocasion = ocasionElemento.parentElement
            .querySelector('span').textContent.trim();


        // Obtener los datos del cliente.
        const nombre = document.querySelector('#nombre').value.trim();
        const telefono = document.querySelector('#telefono').value.trim();
        const fechaOriginal = document.querySelector('#fecha').value;

        const idea = document.querySelector('#idea-tarta')
            ? document.querySelector('#idea-tarta').value.trim()
            : 'No especificada';


        // Validar los datos obligatorios.
        if (!nombre || !telefono || !fechaOriginal) {
            alert(
                'Por favor, completa tu nombre, teléfono y fecha de entrega.'
            );
            return;
        }

        const partesFecha = fechaOriginal.split('-');

        const fecha = partesFecha.length === 3
            ? `${partesFecha[2]}/${partesFecha[1]}/${partesFecha[0]}`
            : fechaOriginal;


        // Crear el mensaje para WhatsApp.
        const mensaje =
            'Hola, Tartas Ara. Me gustaría realizar el siguiente pedido:\n\n' +

            'MI TARTA\n\n' +
            'Tamaño: ' + tamaño + '\n' +
            'Porciones: ' + porciones + '\n' +
            'Bizcocho: ' + bizcocho + '\n' +
            'Relleno: ' + relleno + '\n' +
            'Ocasión: ' + ocasion + '\n\n' +

            'IDEA DE MI TARTA\n\n' +
            (idea || 'No especificada') + '\n\n' +

            'DATOS DE ENTREGA\n\n' +
            'Nombre: ' + nombre + '\n' +
            'Teléfono: ' + telefono + '\n' +
            'Fecha de entrega: ' + fecha + '\n\n' +

            'Quedo pendiente a la confirmación del precio y del pedido. ¡Gracias!\n\n' +

            'FOTO DE REFERENCIA:';

        const numeroWhatsApp = '34654257496';

        const urlWhatsApp =
            'https://wa.me/' +
            numeroWhatsApp +
            '?text=' +
            encodeURIComponent(mensaje);

        window.location.href = urlWhatsApp;
    });
}


/* ================================
   ANIMACIONES AL HACER SCROLL
================================ */

const elementos = document.querySelectorAll(
    '.reveal:not(.tarta-form):not(.pedido-resumen)'
);

const observer = new IntersectionObserver(
    function (entradas, observador) {
        entradas.forEach(function (entrada) {
            if (entrada.isIntersecting) {
                entrada.target.classList.add('active');

                observador.unobserve(entrada.target);
            }
        });
    },
    {
        threshold: 0.05
    }
);

elementos.forEach(function (elemento) {
    observer.observe(elemento);
});


/* ================================
   ANIMACIÓN DE PERSONALIZA
================================ */

const personaliza = document.querySelector('.personaliza-content');

if (personaliza) {
    const formulario = personaliza.querySelector('.tarta-form');
    const resumen = personaliza.querySelector('.pedido-resumen');

    const observerPersonaliza = new IntersectionObserver(
        function (entradas, observador) {
            entradas.forEach(function (entrada) {
                if (entrada.isIntersecting) {

                    if (formulario) {
                        formulario.classList.add('active');
                    }

                    if (resumen) {
                        window.setTimeout(function () {
                            resumen.classList.add('active');
                        }, 250);
                    }

                    observador.unobserve(entrada.target);
                }
            });
        },
        {
            threshold: 0
        }
    );

    observerPersonaliza.observe(personaliza);
}

/* ================================
   VOLVER DE LA GALERÍA
================================ */

const esLanding = window.location.pathname.endsWith('/index.html') ||
    window.location.pathname.endsWith('/');

if (esLanding) {
    const enlaceGaleria = document.querySelector('#abrir-galeria');

    if (enlaceGaleria) {
        enlaceGaleria.addEventListener('click', function () {
            sessionStorage.setItem(
                'posicionLanding',
                window.scrollY.toString()
            );
        });
    }

    window.addEventListener('pageshow', function () {
        const posicionGuardada = sessionStorage.getItem('posicionLanding');

        if (posicionGuardada === null) return;

        if ('scrollRestoration' in history) {
            history.scrollRestoration = 'manual';
        }

        window.scrollTo(0, Number(posicionGuardada));
        sessionStorage.removeItem('posicionLanding');
    });
}

/* Precarga de la primera fila al acercarse a la galería de inicio. */
const vistaGaleria = document.querySelector('.galería-grid');
if (vistaGaleria && 'IntersectionObserver' in window) {
    const precargaGaleria = new IntersectionObserver((entradas, observador) => {
        if (!entradas.some(entrada => entrada.isIntersecting)) return;
        observador.disconnect();
        [4, 5, 6].forEach(numero => {
            const imagen = new Image();
            imagen.fetchPriority = 'low';
            imagen.src = `img/tarta${numero}.webp`;
        });
    }, { rootMargin: '200px' });
    precargaGaleria.observe(vistaGaleria);
}
