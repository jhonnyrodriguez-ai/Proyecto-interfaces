document.addEventListener("DOMContentLoaded", function() {
    const tarjetas = document.querySelectorAll('.mi-tarjeta');
             
    for (const tarjeta of tarjetas) {
        tarjeta.addEventListener('mouseenter', function() {
            this.classList.add('card-hover-efecto'); 
        });
                    
        tarjeta.addEventListener('mouseleave', function() {
            this.classList.remove('card-hover-efecto');
        });
    }
});