
 // Lista donde se guardarán los productos del carrito
let carrito = [];

// Seleccionar todos los botones para agregar productos
const botonesAgregar = document.querySelectorAll(".agregar-carrito");

// Seleccionar el contador de productos del carrito
const contadorCarrito = document.getElementById("contador-carrito");

// Seleccionar la lista donde aparecerán los productos agregados
const listaCarrito = document.getElementById("lista-carrito");

// Seleccionar el elemento que mostrará el total de la compra
const totalCarrito = document.getElementById("total-carrito");

// Función para actualizar el contenido del carrito
function actualizarCarrito() {

    // Limpiar la lista antes de mostrar los productos
    listaCarrito.innerHTML = "";

    // Calcular el precio total de los productos
    let total = 0;
    carrito.forEach(producto => {

    // Crear un elemento para mostrar el producto
    const elemento = document.createElement("li");

    // Mostrar el nombre y el precio del producto
    elemento.textContent = producto.nombre + " - $" + producto.precio.toFixed(2);

    // Agregar el producto a la lista del carrito
    listaCarrito.appendChild(elemento);
    // Crear un botón para eliminar el producto
const botonEliminar = document.createElement("button");

botonEliminar.textContent = "Eliminar";
botonEliminar.type = "button";

// Eliminar el producto seleccionado
botonEliminar.addEventListener("click", () => {
    const indice = carrito.indexOf(producto);
    carrito.splice(indice, 1);
    actualizarCarrito();
});

// Agregar el botón a la lista
elemento.appendChild(botonEliminar);

    // Sumar el precio del producto
    total += producto.precio;

});
    // Mostrar el total de la compra
    totalCarrito.textContent = "$" + total.toFixed(2);

    // Actualizar la cantidad de productos del carrito
    contadorCarrito.textContent = carrito.length;
}
// Recorrer todos los botones para agregar productos
botonesAgregar.forEach(boton => {

    // Escuchar cuando el cliente haga clic
    boton.addEventListener("click", () => {

        // Obtener el nombre del producto
        const nombre = boton.dataset.nombre;

        // Obtener el precio del producto
        const precio = Number(boton.dataset.precio);

        // Agregar el producto al carrito
        carrito.push({
            nombre: nombre,
            precio: precio
        });

        // Actualizar la información del carrito
        actualizarCarrito();

    });

});
// Seleccionar el botón para continuar con la compra
const botonContinuar = document.getElementById("btn-continuar");

// Llevar al cliente al formulario de compra
botonContinuar.addEventListener("click", () => {
    document.getElementById("contacto").scrollIntoView({
        behavior: "smooth"
    });
});
// Seleccionar el formulario de compra
const formularioCompra = document.getElementById("formulario-compra");

// Seleccionar el mensaje que mostrará el formulario
const mensajeFormulario = document.getElementById("mensaje-formulario");

// Seleccionar la sección de confirmación
const mensajeConfirmacion = document.getElementById("mensaje-confirmacion");
// Escuchar el envío del formulario
formularioCompra.addEventListener("submit", (evento) => {

    // Evitar que la página se recargue
    evento.preventDefault();

    // Verificar que existan productos en el carrito
    if (carrito.length === 0) {
        mensajeFormulario.textContent = "Primero debes agregar productos al carrito.";
        return;
    }

    // Mostrar mensaje de confirmación
    mensajeFormulario.textContent = "¡Datos enviados correctamente!";

    mensajeConfirmacion.textContent = "¡Gracias por tu compra en Mundo Shopping! Tu pedido ha sido registrado.";

    // Llevar al cliente a la sección de confirmación
    document.getElementById("confirmacion").scrollIntoView({
        behavior: "smooth"
    });

});
// Seleccionar el botón para cambiar el tema
const botonTema = document.getElementById("boton-tema");
//// Cambiar entre modo claro y modo oscuro
botonTema.addEventListener("click", () => {

    // Activar o desactivar el modo oscuro
    const modoOscuroActivo = document.body.classList.toggle("modo-oscuro");

    if (modoOscuroActivo) {
        botonTema.textContent = "☀️ Modo claro";
        botonTema.setAttribute("aria-label", "Activar modo claro");
    } else {
        botonTema.textContent = "🌙 Modo oscuro";
        botonTema.setAttribute("aria-label", "Activar modo oscuro");
    }
});