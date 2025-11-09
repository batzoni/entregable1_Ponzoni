const productos = [
  { nombre: "Manzana", precio: 4000 },
  { nombre: "Banana", precio: 2500 },
  { nombre: "Papa", precio: 500 },
  { nombre: "Cebolla", precio: 1000 },
  { nombre: "Zanahoria", precio: 400 },
  { nombre: "Espinaca", precio: 1000 },
];

function buscarProducto(nombre) {
  // Buscamos el producto ignorando mayúsculas/minúsculas
  return (
    productos.find(
      (prod) => prod.nombre.toLowerCase() === nombre.toLowerCase()
    ) || null
  );
}

function calcularTotal(listaPrecios) {
  let total = 0;
  for (let precio of listaPrecios) {
    total += precio;
  }
  return total;
}

function simuladorCompras() {
  const carrito = [];
  let continuar = true;

  alert(
    "Bienvenido a Tropezón Quinta Fresca 🛒\n'¡De la quinta a tu mesa!'\n\nEscribí 'menu' para ver la lista de productos o 'salir' para terminar."
  );

  while (continuar) {
    let entrada = prompt(
      "Elegí el producto que querés, o escribí 'menu' o 'salir':"
    );

    if (!entrada) {
      alert("Debés escribir algo válido.");
      continue;
    }

    if (entrada.toLowerCase() === "salir") {
      continuar = false;
      break;
    }

    if (entrada.toLowerCase() === "menu") {
      let lista = "Menú de productos disponibles:\n\n";
      for (let prod of productos) {
        lista += `- ${prod.nombre}: $${prod.precio} (x Kg)\n`;
      }
      alert(lista);
      continue;
    }

    const productoEncontrado = buscarProducto(entrada);

    if (productoEncontrado) {
      let gramos = parseInt(
        prompt(
          `Ingresaste ${productoEncontrado.nombre}.\n¿Cuántos gramos querés? (mínimo 250 gr)`
        )
      );

      if (isNaN(gramos) || gramos < 250) {
        alert("Cantidad inválida. Venta mínima por producto: 250 gr.");
        continue;
      }

      // Calculamos el precio proporcional
      const precioFinal = (productoEncontrado.precio * gramos) / 1000;

      carrito.push(precioFinal);
      alert(
        `Agregaste ${gramos} gr. de ${productoEncontrado.nombre} ($${precioFinal}) al carrito.`
      );
    } else {
      alert("Ese producto no está disponible.");
    }
  }

  if (carrito.length > 0) {
    const total = calcularTotal(carrito);
    alert(`🧾 El total de tu compra es: $${total}`);
    console.log("Detalle de compra:", carrito, "Total:", total);
  } else {
    alert("No compraste nada.");
  }
}

simuladorCompras();
