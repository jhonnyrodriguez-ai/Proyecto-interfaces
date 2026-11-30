document.addEventListener("DOMContentLoaded", function() {
    
    // Capturar botones de comprar
    const botonesComprar = document.querySelectorAll('.btn-comprar');
    
    // Asignar eventos de clic
    for (const boton of botonesComprar) {
        boton.addEventListener('click', function(evento) {
            const tarjeta = this.closest('.pizza-card');
            const nombrePizza = tarjeta.querySelector('h3').textContent;
            const precioPizza = tarjeta.querySelector('.precio-comprar span').textContent;
            
            alert(`¡Agregaste ${nombrePizza} al carrito!\nPrecio: ${precioPizza}`);
        });
    }

    // Actualizar copyright dinámico
    const copyright = document.querySelector('#copyright');
    if (copyright) {
        const anioActual = new Date().getFullYear();
        copyright.textContent = `© ${anioActual} Fuego & Masa. Todos los derechos reservados.`;
    }
});