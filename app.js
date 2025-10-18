// --- Modelo de Datos (simulado) ---
const tours = [
    {
        id: 1,
        nombre: "Pico Naiguatá",
        precio: 50,
        imagen: "img/naiguata.jpg",
        descripcion: "Una de las cimas más altas y desafiantes del Ávila. Un trekking de dos días que ofrece vistas espectaculares y una experiencia inolvidable. Incluye guía, equipo de seguridad y pernocta en campamento.",
        duracion: "2 días, 1 noche",
        fechas_disponibles: "2025-10-20, 2025-11-15, 2025-12-05"
    },
    {
        id: 2,
        nombre: "Sendero de la Julia",
        precio: 30,
        imagen: "img/lajulia.jpg",
        descripcion: "Ideal para principiantes, con vistas panorámicas de Caracas y un recorrido de dificultad baja a moderada. Perfecto para una escapada de medio día con la familia o amigos. Incluye refrigerios y guía.",
        duracion: "4 horas",
        fechas_disponibles: "2025-10-05, 2025-10-25, 2025-11-08"
    },
    {
        id: 3,
        nombre: "Cascada de La Llovizna",
        precio: 45,
        imagen: "img/llovizna.JPG",
        descripcion: "Un tour que te lleva a una de las cascadas más hermosas y menos conocidas del Ávila. Ideal para amantes de la naturaleza que buscan un lugar tranquilo para refrescarse.",
        duracion: "6 horas",
        fechas_disponibles: "2025-10-22, 2025-11-12"
    }
];

// --- Controlador (Lógica de la Aplicación) ---
let carrito = JSON.parse(localStorage.getItem('carrito')) || [];
let usuario = JSON.parse(localStorage.getItem('usuario')) || null;
const carritoPanel = document.getElementById("carrito-panel");
const carritoIconContainer = document.querySelector(".carrito-icon-container");
const userIconContainer = document.querySelector(".user-icon-container");
const userMenu = document.querySelector(".user-menu");
const authModal = document.getElementById("auth-modal");
const authForm = document.getElementById("auth-form");

document.addEventListener("DOMContentLoaded", () => {
    renderizarTours();
    renderizarCarrito();
    actualizarEstadoUsuario();
    setupEventListeners();
});

function renderizarTours() {
    const contenedorTours = document.getElementById("tours-container");
    contenedorTours.innerHTML = '';
    tours.forEach(tour => {
        const tourCard = document.createElement("div");
        tourCard.classList.add("card-tour");
        
        // Crea las opciones del selector de fecha a partir del modelo de datos
        const fechasOpciones = tour.fechas_disponibles.split(', ').map(fecha => {
            return `<option value="${fecha}">${fecha}</option>`;
        }).join('');

        tourCard.innerHTML = `
            <img src="${tour.imagen}" alt="${tour.nombre}">
            <h3>${tour.nombre}</h3>
            <p class="precio">Precio: ${tour.precio}$.</p>
            <div class="botones">
                <div class="cantidad-selector">
                    <label for="cantidad-${tour.id}">Cantidad:</label>
                    <input type="number" id="cantidad-${tour.id}" value="1" min="1" max="10">
                </div>
                <div class="fecha-selector">
                    <label for="fecha-${tour.id}">Fecha:</label>
                    <select id="fecha-${tour.id}">${fechasOpciones}</select>
                </div>
                <button class="btn-reservar" data-id="${tour.id}">Reservar ahora</button>
                <button class="btn-detalles" data-id="${tour.id}">Ver detalles</button>
            </div>
        `;
        contenedorTours.appendChild(tourCard);
    });
}

function renderizarCarrito() {
    const listaCarrito = document.getElementById("lista-carrito");
    const contadorItemsSpan = document.querySelector(".contador-items");
    listaCarrito.innerHTML = '';
    let total = 0;
    let totalItems = 0;

    carrito.forEach(item => {
        const tourData = tours.find(t => t.id === item.id);
        if (tourData) {
            const li = document.createElement("li");
            li.innerHTML = `
                <span>${tourData.nombre} (${item.fecha}) (x ${item.cantidad})</span>
                <span>${tourData.precio * item.cantidad}$. </span>
                <button class="btn-eliminar" data-id="${item.id}">X</button>
            `;
            listaCarrito.appendChild(li);
            total += tourData.precio * item.cantidad;
            totalItems += item.cantidad;
        }
    });

    document.getElementById("carrito-total").textContent = total;
    contadorItemsSpan.textContent = totalItems;
    localStorage.setItem('carrito', JSON.stringify(carrito));

    // Lógica para mostrar/ocultar el contador
    if (totalItems > 0) {
        contadorItemsSpan.classList.remove("hidden");
    } else {
        contadorItemsSpan.classList.add("hidden");
    }
}

function actualizarEstadoUsuario() {
    const userNameElement = document.getElementById("user-name");
    const loginBtn = document.getElementById("login-btn");
    const registerBtn = document.getElementById("register-btn");
    const myBookingsBtn = document.getElementById("my-bookings-btn");
    const logoutBtn = document.getElementById("logout-btn");
    
    if (usuario) {
        userNameElement.textContent = usuario.nombre;
        loginBtn.classList.add("hidden");
        registerBtn.classList.add("hidden");
        myBookingsBtn.classList.remove("hidden");
        logoutBtn.classList.remove("hidden");
    } else {
        userNameElement.textContent = "Invitado";
        loginBtn.classList.remove("hidden");
        registerBtn.classList.remove("hidden");
        myBookingsBtn.classList.add("hidden");
        logoutBtn.classList.add("hidden");
    }
}

function setupEventListeners() {
    // Event listeners para tours
    document.getElementById("tours-container").addEventListener("click", (e) => {
        if (e.target.classList.contains("btn-reservar")) {
            const tourId = parseInt(e.target.dataset.id);
            const cantidadInput = document.getElementById(`cantidad-${tourId}`);
            const cantidad = parseInt(cantidadInput.value);
            // Llama a la función de agregar al carrito
            agregarAlCarrito(tourId, cantidad);
        }
        if (e.target.classList.contains("btn-detalles")) {
            const tourId = parseInt(e.target.dataset.id);
            mostrarModalDetalles(tourId);
        }
    });

    // Lógica de toggle (abrir/cerrar) al hacer clic en el ícono del carrito
    carritoIconContainer.addEventListener("click", (e) => {
        // Detiene la propagación para que el clic no sea interpretado inmediatamente como "click outside"
        e.stopPropagation(); 
        carritoPanel.classList.toggle("activo");
    });

    // Lógica de toggle (abrir/cerrar) al hacer clic en el ícono de usuario
    userIconContainer.addEventListener("click", (e) => {
        e.stopPropagation();
        userMenu.classList.toggle("active");
    });

    document.getElementById("lista-carrito").addEventListener("click", (e) => {
        if (e.target.classList.contains("btn-eliminar")) {
            const tourId = parseInt(e.target.dataset.id);
            eliminarDelCarrito(tourId);
        }
    });

    // Event listeners para el menú de usuario
    document.getElementById("login-btn").addEventListener("click", (e) => {
        e.preventDefault();
        mostrarModalAuth("login");
        userMenu.classList.remove("active");
    });

    document.getElementById("register-btn").addEventListener("click", (e) => {
        e.preventDefault();
        mostrarModalAuth("register");
        userMenu.classList.remove("active");
    });

    document.getElementById("my-bookings-btn").addEventListener("click", (e) => {
        e.preventDefault();
        mostrarMisReservas();
        userMenu.classList.remove("active");
    });

    document.getElementById("logout-btn").addEventListener("click", (e) => {
        e.preventDefault();
        cerrarSesion();
        userMenu.classList.remove("active");
    });

    // Event listeners para el modal de autenticación
    authForm.addEventListener("submit", manejarAuth);
    document.getElementById("auth-switch-link").addEventListener("click", (e) => {
        e.preventDefault();
        const isLogin = document.getElementById("auth-modal-title").textContent === "Iniciar Sesión";
        mostrarModalAuth(isLogin ? "register" : "login");
    });

    document.querySelectorAll(".cerrar-modal").forEach(btn => {
        btn.addEventListener("click", () => {
            document.getElementById("modal-detalles").style.display = "none";
            authModal.style.display = "none";
        });
    });

    // Event listener para el botón de confirmar reserva
    const btnConfirmarReserva = document.getElementById("btn-confirmar-reserva");
    btnConfirmarReserva.addEventListener("click", confirmarReserva);

    // Event listener para cerrar al hacer clic fuera
    document.addEventListener('click', handleClickOutside);
}

// Manejador de clic fuera del carrito y menú de usuario
function handleClickOutside(event) {
    const isClickInsidePanel = carritoPanel.contains(event.target);
    const isClickOnCarritoIcon = carritoIconContainer.contains(event.target);
    const isClickInsideUserMenu = userMenu.contains(event.target);
    const isClickOnUserIcon = userIconContainer.contains(event.target);

    // Si el panel está activo (abierto) Y el clic no fue dentro del panel Y el clic no fue en el ícono
    if (carritoPanel.classList.contains('activo') && !isClickInsidePanel && !isClickOnCarritoIcon) {
        carritoPanel.classList.remove('activo');
    }

    // Si el menú de usuario está activo Y el clic no fue dentro del menú Y el clic no fue en el ícono
    if (userMenu.classList.contains('active') && !isClickInsideUserMenu && !isClickOnUserIcon) {
        userMenu.classList.remove('active');
    }
}

function agregarAlCarrito(id, cantidad) {
    const fechaSelector = document.getElementById(`fecha-${id}`);
    const fechaSeleccionada = fechaSelector.value;

    if (!fechaSeleccionada) {
        mostrarNotificacion("Por favor, selecciona una fecha.", "error");
        return;
    }
    
    // Busca si ya existe un ítem con el mismo tour Y la misma fecha
    const tourExistente = carrito.find(item => item.id === id && item.fecha === fechaSeleccionada);
    
    if (tourExistente) {
        tourExistente.cantidad += cantidad;
    } else {
        // Agrega un nuevo ítem con la fecha seleccionada
        carrito.push({ id, cantidad, fecha: fechaSeleccionada });
    }

    renderizarCarrito();
    mostrarNotificacion("¡Tour agregado al carrito!", "exito");
}

function eliminarDelCarrito(id) {
    // Si el usuario seleccionó un ítem con una fecha, se eliminará solo ese
    carrito = carrito.filter(item => item.id !== id);
    renderizarCarrito();
}

function mostrarNotificacion(mensaje, tipo = 'exito') {
    const notificacion = document.getElementById("notificacion");
    notificacion.textContent = mensaje;
    
    // Agrega clases para cambiar el color según el tipo de mensaje
    notificacion.classList.remove('exito', 'error');
    if (tipo === 'error') {
        notificacion.classList.add('error');
    } else {
        notificacion.classList.add('exito');
    }

    notificacion.classList.add("mostrar");
    setTimeout(() => {
        notificacion.classList.remove("mostrar");
    }, 3000);
}

function mostrarModalDetalles(id) {
    const tour = tours.find(t => t.id === id);
    if (tour) {
        // Cargar el nombre y la imagen al modal
        document.getElementById("modal-titulo").textContent = tour.nombre;
        document.getElementById("modal-imagen").src = tour.imagen;
        document.getElementById("modal-imagen").alt = "Imagen de " + tour.nombre;
        
        document.getElementById("modal-descripcion").textContent = tour.descripcion;
        document.getElementById("modal-duracion").textContent = tour.duracion;
        document.getElementById("modal-fechas").textContent = tour.fechas_disponibles;
        document.getElementById("modal-detalles").style.display = "flex";
    }
}

function mostrarModalAuth(tipo) {
    const modalTitle = document.getElementById("auth-modal-title");
    const submitBtn = document.getElementById("auth-submit-btn");
    const switchText = document.getElementById("auth-switch-text");
    const switchLink = document.getElementById("auth-switch-link");
    const nameGroup = document.getElementById("name-group");
    
    if (tipo === "login") {
        modalTitle.textContent = "Iniciar Sesión";
        submitBtn.textContent = "Iniciar Sesión";
        switchText.innerHTML = '¿No tienes cuenta? <a href="#" id="auth-switch-link">Regístrate aquí</a>';
        nameGroup.classList.add("hidden");
    } else {
        modalTitle.textContent = "Registrarse";
        submitBtn.textContent = "Registrarse";
        switchText.innerHTML = '¿Ya tienes cuenta? <a href="#" id="auth-switch-link">Inicia sesión aquí</a>';
        nameGroup.classList.remove("hidden");
    }
    
    // Reasignar el event listener después de cambiar el contenido
    document.getElementById("auth-switch-link").addEventListener("click", (e) => {
        e.preventDefault();
        const isLogin = document.getElementById("auth-modal-title").textContent === "Iniciar Sesión";
        mostrarModalAuth(isLogin ? "register" : "login");
    });
    
    authModal.style.display = "flex";
    authForm.reset();
}

function manejarAuth(e) {
    e.preventDefault();
    
    const email = document.getElementById("email").value;
    const password = document.getElementById("password").value;
    const name = document.getElementById("name").value;
    const isLogin = document.getElementById("auth-modal-title").textContent === "Iniciar Sesión";
    
    // Simulación de autenticación (en un caso real, esto se haría con una API)
    if (isLogin) {
        // Simulación de inicio de sesión
        if (email && password) {
            // En un caso real, verificaríamos con una base de datos
            usuario = {
                email: email,
                nombre: "Usuario Demo" // En un caso real, vendría de la BD
            };
            localStorage.setItem('usuario', JSON.stringify(usuario));
            actualizarEstadoUsuario();
            authModal.style.display = "none";
            mostrarNotificacion("¡Sesión iniciada correctamente!", "exito");
        } else {
            mostrarNotificacion("Por favor, completa todos los campos.", "error");
        }
    } else {
        // Simulación de registro
        if (email && password && name) {
            // En un caso real, enviaríamos los datos al servidor
            usuario = {
                email: email,
                nombre: name
            };
            localStorage.setItem('usuario', JSON.stringify(usuario));
            actualizarEstadoUsuario();
            authModal.style.display = "none";
            mostrarNotificacion("¡Cuenta creada correctamente!", "exito");
        } else {
            mostrarNotificacion("Por favor, completa todos los campos.", "error");
        }
    }
}

function cerrarSesion() {
    usuario = null;
    localStorage.removeItem('usuario');
    actualizarEstadoUsuario();
    mostrarNotificacion("Sesión cerrada correctamente.", "exito");
}

function mostrarMisReservas() {
    // En un caso real, esto cargaría las reservas del usuario desde la base de datos
    mostrarNotificacion("Funcionalidad 'Mis Reservas' en desarrollo.", "exito");
}

async function confirmarReserva() {
    if (carrito.length === 0) {
        mostrarNotificacion("Tu carrito está vacío.", "error");
        return;
    }

    const carritoConDetalles = carrito.map(item => {
        const tour = tours.find(t => t.id === item.id);
        return {
            id: tour.id,
            nombre: tour.nombre,
            cantidad: item.cantidad,
            precio_total: tour.precio * item.cantidad,
            fecha_tour: item.fecha
        };
    });

    try {
        const response = await fetch('guardar_reserva.php', {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json'
            },
            body: JSON.stringify({ items: carritoConDetalles })
        });

        const data = await response.json();

        if (data.success) {
            mostrarNotificacion("¡Reserva confirmada con éxito!", "exito");
            // Vaciar el carrito después de una reserva exitosa
            carrito = [];
            renderizarCarrito();
            carritoPanel.classList.remove("activo"); // Cierra el panel
        } else {
            mostrarNotificacion("Error: " + data.message, "error");
        }
    } catch (error) {
        console.error('Error al confirmar la reserva:', error);
        mostrarNotificacion("Hubo un problema de conexión. Inténtalo de nuevo.", "error");
    }
}