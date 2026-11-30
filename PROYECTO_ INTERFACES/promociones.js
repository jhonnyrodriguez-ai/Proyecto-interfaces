
function mostrarPromocion(numero) {

    let titulo = "";
    let detalle = "";
    let imagen = "";
    let precio = "";

    switch (numero) {

        case 1:
            titulo = "Lunes de sabor";
            detalle = "¡10% de descuento en todas las pizzas familiares! Incluye una bebida personal gratis.";
            imagen = "promo-lunes.jpg";
            precio = "Precio antes: S/ 50.00\nAhora: S/ 45.00";
            break;

        case 2:
            titulo = "Martes 2x1";
            detalle = "¡Compra una pizza grande y lleva otra mediana gratis!";
            imagen = "promo-martes.jpg";
            precio = "Precio promocional: S/ 55.00";
            break;

        case 3:
            titulo = "Miércoles familiar";
            detalle = "¡20% de descuento en tu pizza familiar! Incluye pan al ajo.";
            imagen = "promo-miercoles.jpg";
            precio = "Precio antes: S/ 60.00\nAhora: S/ 48.00";
            break;

        case 4:
            titulo = "Domingo especial";
            detalle = "¡Compra una pizza grande y recibe una gaseosa de 1 litro y pan al ajo gratis!";
            imagen = "promo-domingo.jpg";
            precio = "Precio promocional: S/ 65.00";
            break;
    }

    document.getElementById("tituloVentana").innerText = titulo;

    document.getElementById("detalleVentana").innerText = detalle;

    document.getElementById("imagenPromocion").src = imagen;

    document.getElementById("precioVentana").innerText = precio;

    document.getElementById("ventana").style.display = "flex";
}

function cerrarVentana() {
    document.getElementById("ventana").style.display = "none";
}



