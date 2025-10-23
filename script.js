const productos = [
    {

    nombre: 'Yves Saint Laurent7Rouge Volupte',
    descripcion: 'Labial tono 7.',
    precio: 800,
    imagen: 'img/img1.jpg',
    },
    {
    nombre: 'Yves Saint Laurent',
    descripcion: 'Labial color Nude Rosa',
    precio: 1500,
    imagen: 'img/img2.jpg'
    },
    {
    nombre: 'Yves Saint Laurent',
    descripcion: 'Labial color Rojo.',
    precio: 11000,
    imagen: 'img/img3.jpg'
    }, 
    {
    nombre: 'Yves Saint Laurent',
    descripcion: 'Labial color Rojo Burgundy.',
    precio: 1000,
    imagen: 'img/img4.jpg'
    }
    ];
    const catalogo = document.getElementById('catalogo');
function crearTarjetaProducto(producto) {
const card = document.createElement('div');
card.className = 'producto-card';
const imagen = document.createElement('img');
imagen.src = producto.imagen;
imagen.alt = producto.nombre;
const titulo = document.createElement('h2');
titulo.textContent = producto.nombre;
const descripcion = document.createElement('p');
descripcion.textContent = producto.descripcion;
const precio = document.createElement('span');
precio.className = 'precio';
precio.textContent = `$${producto.precio.toFixed(2)}`;
const boton = document.createElement('button');
boton.className = 'btn-comprar';
boton.textContent = 'Comprar';
card.appendChild(imagen);
card.appendChild(titulo);
card.appendChild(descripcion);
card.appendChild(precio);
card.appendChild(boton);
return card;
}
function renderizarCatalogo() {
    productos.forEach(producto => {
    const tarjeta = crearTarjetaProducto(producto);
    catalogo.appendChild(tarjeta);
    });
    }
    window.onload = renderizarCatalogo;