// === CARRITO FUNCIONAL CON LOCALSTORAGE ===

// Cargar carrito desde localStorage o inicializar vacío
let carrito = JSON.parse(localStorage.getItem('carrito')) || [];

// Función para guardar el carrito en localStorage
function guardarCarrito() {
  localStorage.setItem('carrito', JSON.stringify(carrito));
  actualizarContadorCarrito();
}

// Actualizar contador de carrito en todas las páginas
function actualizarContadorCarrito() {
  const contadores = document.querySelectorAll('#cartCount');
  const totalItems = carrito.reduce((sum, item) => sum + item.cantidad, 0);
  contadores.forEach(contador => {
    contador.textContent = totalItems;
  });
}

// Función para agregar producto al carrito
function agregarCarrito(nombre, precio) {
  // Verificar si el producto ya existe en el carrito
  const productoExistente = carrito.find(item => item.nombre === nombre);
  
  if (productoExistente) {
    // Si existe, incrementar cantidad
    productoExistente.cantidad++;
  } else {
    // Si no existe, agregarlo
    carrito.push({ 
      nombre: nombre, 
      precio: precio,
      cantidad: 1 
    });
  }
  
  guardarCarrito();
  mostrarNotificacion(`${nombre} agregado al carrito`);
  
  // Si estamos en la página del carrito, actualizar vista
  if (document.getElementById('listaCarrito')) {
    renderizarCarrito();
  }
}

// Mostrar notificación temporal
function mostrarNotificacion(mensaje) {
  // Eliminar notificación existente si la hay
  const notifExistente = document.querySelector('.notificacion-carrito');
  if (notifExistente) {
    notifExistente.remove();
  }
  
  const notif = document.createElement('div');
  notif.className = 'notificacion-carrito';
  notif.textContent = mensaje;
  notif.style.cssText = `
    position: fixed;
    top: 160px;
    right: 20px;
    background: #2e7d32;
    color: white;
    padding: 15px 25px;
    border-radius: 8px;
    box-shadow: 0 4px 12px rgba(0,0,0,0.2);
    z-index: 10000;
    animation: slideIn 0.3s ease;
    font-weight: 600;
  `;
  
  document.body.appendChild(notif);
  
  setTimeout(() => {
    notif.style.animation = 'slideOut 0.3s ease';
    setTimeout(() => notif.remove(), 300);
  }, 2500);
}

// Agregar estilos de animación
const style = document.createElement('style');
style.textContent = `
  @keyframes slideIn {
    from { transform: translateX(400px); opacity: 0; }
    to { transform: translateX(0); opacity: 1; }
  }
  @keyframes slideOut {
    from { transform: translateX(0); opacity: 1; }
    to { transform: translateX(400px); opacity: 0; }
  }
`;
document.head.appendChild(style);

// Renderizar carrito completo (para página carrito.html)
function renderizarCarrito() {
  const listaCarrito = document.getElementById('listaCarrito');
  const totalText = document.getElementById('totalText');
  
  if (!listaCarrito) return;
  
  listaCarrito.innerHTML = '';
  
  if (carrito.length === 0) {
    listaCarrito.innerHTML = `
      <div style="text-align: center; padding: 40px; color: #666;">
        <p style="font-size: 3rem; margin-bottom: 10px;">🛒</p>
        <h3>Tu carrito está vacío</h3>
        <p>Agrega productos desde nuestra <a href="productos.html" style="color: #2e7d32; text-decoration: underline;">tienda</a></p>
      </div>
    `;
    if (totalText) totalText.textContent = 'Total: S/ 0.00';
    return;
  }
  
  let totalGeneral = 0;
  
  carrito.forEach((item, index) => {
    const subtotal = item.precio * item.cantidad;
    totalGeneral += subtotal;
    
    const itemDiv = document.createElement('div');
    itemDiv.className = 'item-carrito';
    itemDiv.innerHTML = `
      <div class="item-info">
        <strong>${item.nombre}</strong>
        <span style="color: #666;">Precio unitario: S/ ${item.precio.toFixed(2)}</span>
        <div style="display: flex; align-items: center; gap: 10px; margin-top: 8px;">
          <button onclick="cambiarCantidad(${index}, -1)" class="btn-cantidad">−</button>
          <span style="font-weight: 700; min-width: 30px; text-align: center;">${item.cantidad}</span>
          <button onclick="cambiarCantidad(${index}, 1)" class="btn-cantidad">+</button>
        </div>
      </div>
      <div class="item-actions">
        <strong style="color: #2e7d32; font-size: 18px;">S/ ${subtotal.toFixed(2)}</strong>
        <button onclick="eliminarProducto(${index})" style="background: #c62828; color: white; border: none; padding: 6px 12px; border-radius: 5px; cursor: pointer; margin-top: 8px;">Eliminar</button>
      </div>
    `;
    listaCarrito.appendChild(itemDiv);
  });
  
  if (totalText) {
    totalText.textContent = `Total: S/ ${totalGeneral.toFixed(2)}`;
  }
}

// Cambiar cantidad de un producto
function cambiarCantidad(index, cambio) {
  carrito[index].cantidad += cambio;
  
  if (carrito[index].cantidad <= 0) {
    eliminarProducto(index);
  } else {
    guardarCarrito();
    renderizarCarrito();
  }
}

// Eliminar producto del carrito
function eliminarProducto(index) {
  const nombreProducto = carrito[index].nombre;
  carrito.splice(index, 1);
  guardarCarrito();
  renderizarCarrito();
  mostrarNotificacion(`${nombreProducto} eliminado del carrito`);
}

// Vaciar carrito completo
function vaciarCarrito() {
  if (carrito.length === 0) {
    alert('El carrito ya está vacío');
    return;
  }
  
  if (confirm('¿Estás seguro de vaciar el carrito?')) {
    carrito = [];
    guardarCarrito();
    renderizarCarrito();
    mostrarNotificacion('Carrito vaciado');
  }
}

// Finalizar compra
function finalizarCompra() {
  if (carrito.length === 0) {
    alert('Tu carrito está vacío.');
    return;
  }
  
  const total = carrito.reduce((sum, item) => sum + (item.precio * item.cantidad), 0);
  const resumen = carrito.map(item => 
    `${item.nombre} x${item.cantidad} - S/ ${(item.precio * item.cantidad).toFixed(2)}`
  ).join('\n');
  
  const mensaje = `Resumen de tu compra:\n\n${resumen}\n\nTotal: S/ ${total.toFixed(2)}\n\n¿Deseas proceder con el pago?`;
  
  if (confirm(mensaje)) {
    alert(`¡Gracias por tu compra!\n\nTotal pagado: S/ ${total.toFixed(2)}\n\nSerás redirigido a la página de confirmación.`);
    carrito = [];
    guardarCarrito();
    renderizarCarrito();
  }
}

// Marcar el enlace activo según la página actual
function marcarEnlaceActivo() {
  const paginaActual = window.location.pathname.split('/').pop() || 'index.html';
  const enlaces = document.querySelectorAll('nav a');
  
  enlaces.forEach(enlace => {
    const href = enlace.getAttribute('href');
    
    // Eliminar clase active de todos
    enlace.classList.remove('active');
    
    // Agregar clase active al enlace correspondiente
    if (href === paginaActual || 
        (paginaActual === '' && href === 'index.html') ||
        (paginaActual === '/' && href === 'index.html')) {
      enlace.classList.add('active');
    }
  });
}

// Inicializar cuando carga la página
document.addEventListener('DOMContentLoaded', function() {
  // Actualizar contador en todas las páginas
  actualizarContadorCarrito();
  
  // Marcar el enlace activo
  marcarEnlaceActivo();
  
  // Si estamos en la página del carrito, renderizarlo
  if (document.getElementById('listaCarrito')) {
    renderizarCarrito();
    
    // Agregar event listeners a los botones
    const btnVaciar = document.getElementById('vaciarCarrito');
    const btnFinalizar = document.getElementById('finalizarCompra');
    
    if (btnVaciar) {
      btnVaciar.addEventListener('click', vaciarCarrito);
    }
    
    if (btnFinalizar) {
      btnFinalizar.addEventListener('click', finalizarCompra);
    }
  }

  // --- Menú hamburguesa (móvil): abrir/cerrar con animación y accesibilidad ---
  const headerEl = document.querySelector('header');
  const menuToggle = document.getElementById('menuToggle');
  const mainNav = document.getElementById('mainNav');
  const navOverlay = document.getElementById('navOverlay');

  if (menuToggle && mainNav) {
    // Manejar click en el toggle
    // Variables para accesibilidad y para restaurar focus
    let lastFocused = null;
    let focusable = [];
    let firstFocusable = null;
    let lastFocusable = null;

    function updateFocusable() {
      focusable = Array.from(mainNav.querySelectorAll('a, button, [tabindex]:not([tabindex="-1"])'))
        .filter(el => !el.hasAttribute('disabled'));
      firstFocusable = focusable[0] || menuToggle;
      lastFocusable = focusable[focusable.length - 1] || menuToggle;
    }

    // Abrir/Cerrar menu con animación optimizada
    menuToggle.addEventListener('click', () => {
      const expanded = menuToggle.getAttribute('aria-expanded') === 'true';
      // Guardar foco actual para restaurarlo al cerrar
      if (!expanded) lastFocused = document.activeElement;

      // requestAnimationFrame para cambios visuales más suaves
      window.requestAnimationFrame(() => {
        const next = !expanded;
        menuToggle.setAttribute('aria-expanded', String(next));
        mainNav.classList.toggle('open', next);
        mainNav.setAttribute('aria-hidden', String(!next));
        if (navOverlay) navOverlay.classList.toggle('open', next);
        document.body.classList.toggle('no-scroll', next);
      });

      if (!expanded) {
        updateFocusable();
        // dar foco al primer link para facilitar navegación con teclado
        setTimeout(() => { firstFocusable && firstFocusable.focus(); }, 220);
        // empezar a capturar TAB
        document.addEventListener('keydown', trapTabKey);
      } else {
        // cerrar: restaurar foco y quitar listener
        document.removeEventListener('keydown', trapTabKey);
        if (lastFocused && lastFocused.focus) setTimeout(() => lastFocused.focus(), 160);
      }
    });

    // Cerrar si se clickea fuera del header (usaremos el overlay o clicks fuera)
    if (navOverlay) {
      navOverlay.addEventListener('click', () => {
        closeMenu();
      });
    }

    // Cerrar al hacer click fuera del header como backup (sólo si menu abierto)
    document.addEventListener('click', (e) => {
      if (menuToggle.getAttribute('aria-expanded') === 'true' && !headerEl.contains(e.target)) {
        closeMenu();
      }
    });

    // Cerrar con ESC
    document.addEventListener('keydown', (e) => {
      if (e.key === 'Escape' && menuToggle.getAttribute('aria-expanded') === 'true') {
        closeMenu();
      }
    });

    // Función de cierre centralizada
    function closeMenu() {
      menuToggle.setAttribute('aria-expanded', 'false');
      mainNav.classList.remove('open');
      mainNav.setAttribute('aria-hidden', 'true');
      if (navOverlay) navOverlay.classList.remove('open');
      document.body.classList.remove('no-scroll');
      document.removeEventListener('keydown', trapTabKey);
      if (menuToggle) menuToggle.focus();
    }

    // Restricción de tab (focus trap) dentro del nav cuando está abierto
    function trapTabKey(e) {
      if (e.key !== 'Tab') return;
      updateFocusable();
      if (focusable.length === 0) return;

      if (e.shiftKey) {
        // Shift + Tab
        if (document.activeElement === firstFocusable) {
          e.preventDefault();
          lastFocusable.focus();
        }
      } else {
        // Tab
        if (document.activeElement === lastFocusable) {
          e.preventDefault();
          firstFocusable.focus();
        }
      }
    }
  }
});