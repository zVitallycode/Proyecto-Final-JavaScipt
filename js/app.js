const catalogo = [
    { codigo: "P001", nombre: "Hamburguesa", precio: 15000 },
    { codigo: "P002", nombre: "Perro caliente", precio: 12000 },
    { codigo: "P003", nombre: "Sándwich", precio: 10000 },
    { codigo: "P004", nombre: "Papas fritas", precio: 7000 },
    { codigo: "P005", nombre: "Bebida", precio: 5000 }
];
let pedido = [];

const producto = document.getElementById("producto");
const cantidad = document.getElementById("cantidad");
const mensaje = document.getElementById("mensaje");
const lista = document.getElementById("lista");
const mostrarPrecioUnitario = document.getElementById("precio");
const mostrarSubtotalProducto = document.getElementById("subtotalProducto");
const mostrarUnidades = document.getElementById("unidades");
const mostrarSubtotal = document.getElementById("subtotal");
const mostrarPorcentaje = document.getElementById("porcentaje");
const mostrarDescuento = document.getElementById("descuento");
const mostrarTotal = document.getElementById("total");
const mostrarDescuento = document.getElementById("descuento");
const mostrarTotal = document.getElementById("total");

function mostrarPrecio() {
    let precio = 0;
    let subtotal = 0;
    let unidades = Number(cantidad.value);

    if (producto.value !== "") {
        precio = catalogo[Number(producto.value)].precio;
        if (Number.isInteger(unidades) && unidades > 0) {
            subtotal = precio * unidades;
        }
    }
mostrarPrecioUnitario.textContent = precio.toLocaleString("es-CO");
mostrarSubtotalProducto.textContent = subtotal.toLocaleString("es-CO");
}

function agregarProducto() {
    let unidades = Number(cantidad.value);

    if (producto.value === "") {
        mensaje.textContent = "Selecciona un producto.";
        return;
    }
    if (!Number.isInteger(unidades) || unidades <= 0) {
        mensaje.textContent = "Ingresa una cantidad entera mayor que cero.";
        return;
    }

    let seleccionado = catalogo[Number(producto.value)];
    let registro = {
        nombre: seleccionado.nombre,
        precio: seleccionado.precio,
        cantidad: unidades,
        subtotal: seleccionado.precio * unidades
    };

    pedido.push(registro);
    mensaje.textContent = "Producto agregado correctamente.";
    producto.value = "";
    cantidad.value = "";
    mostrarPrecio();
    mostrarPedido();
}

function mostrarPedido() {
    let filas = "";
    let unidades = 0;
    let subtotal = 0;
    let porcentaje = 0;

    for (let i = 0; i < pedido.length; i++) {
        let registro = pedido[i];
        unidades = unidades + registro.cantidad;
        subtotal = subtotal + registro.subtotal;

        filas += `<tr>
            <td>${registro.nombre}</td>
            <td>$${registro.precio.toLocaleString("es-CO")}</td>
            <td>${registro.cantidad}</td>
            <td>$${registro.subtotal.toLocaleString("es-CO")}</td>
        </tr>`;
    }

    if (subtotal >= 100000) {
        porcentaje = 10;
    } else if (subtotal >= 50000) {
        porcentaje = 5;
    } else {
        porcentaje = 0;
    }

    let descuento = subtotal * porcentaje / 100;
    let total = subtotal - descuento;

    lista.innerHTML = filas;
    mostrarUnidades.textContent = unidades;
    mostrarSubtotal.textContent = subtotal.toLocaleString("es-CO");
    mostrarPorcentaje.textContent = porcentaje;
    mostrarDescuento.textContent = descuento.toLocaleString("es-CO");
    mostrarTotal.textContent = total.toLocaleString("es-CO");
}

function nuevoPedido() {
    pedido = [];
    producto.value = "";
    cantidad.value = "";
    mensaje.textContent = "";
    mostrarPrecio();
    mostrarPedido();
}

producto.addEventListener("change", mostrarPrecio);
cantidad.addEventListener("input", mostrarPrecio);
agregar.addEventListener("click", agregarProducto);
reiniciar.addEventListener("click", nuevoPedido);
