  function loadModalData() {
    const email = document.getElementById('email').value;
    const subject = document.getElementById('subject').value;
    const message = document.getElementById('message').value;

    document.getElementById('modalEmail').textContent = email;
    document.getElementById('modalSubject').textContent = subject;
    document.getElementById('modalMessage').textContent = message;
  }

  // Array de productos
  const products = [
    {
      nombre: "Little Nigthmares 3",
      comentario: "Vulva la pequeña gran saga de terror.",
      precio: 30,
      imagen: "img/glm.jpg"
    },
    {
      nombre: "Star Craft 2",
      comentario: "Vuelve la guerra a nivel opera espacial.",
      precio: 40,
      imagen: "img/sc.jpg"
    },
    {
      nombre: "God of War",
      comentario: "El inicio de Kratos en la saga nordica ahora de oferta.",
      precio: 20,
      imagen: "img/gow.jpg"
    },
    {
      nombre: "Little Nigthmares 3",
      comentario: "Vulva la pequeña gran saga de terror.",
      precio: 30,
      imagen: "img/glm.jpg"
    }
  ];

 
  let cart = [];

  function displayProducts() {
    const container = document.getElementById('product-list');
    container.innerHTML = ''; // limpiar

    products.forEach((product, index) => {
      const card = document.createElement('div');
      card.className = "col-md-4 mb-4";

      card.innerHTML = `
        <div class="card">
          <img src="${product.imagen}" class="card-img-top" alt="${product.nombre}">
          <div class="card-body">
            <h5 class="card-title">${product.nombre}</h5>
            <p class="card-text">${product.comentario}</p>
            <p class="card-text"><strong>Precio: $${product.precio}</strong></p>
            <button class="btn btn-primary" onclick="addToCart(${index})">Agregar al carrito</button>
          </div>
        </div>
      `;

      container.appendChild(card);
    });
  }

  // Función para agregar productos al carrito
  function addToCart(productIndex) {
    const product = products[productIndex];
    cart.push(product);
    alert(`${product.nombre} agregado al carrito!`);
    console.log(cart); // Puedes mostrar el carrito en consola para prueba
    showProducts(cart);
}

  
  displayProducts();

  //mostrar productos en el carrito
  function showProducts(cart) {
    var total=0
    let htmlOutput = '<ul>'; // Start with the opening unordered list tag

    cart.forEach(function(item) {
    htmlOutput += `<li>${item.nombre} ${item.precio}</li>`; // Append each item wrapped in a list item tag
    total=total+item.precio;
    });
     htmlOutput += `<p>TOTAL: ${total}</p>`;
    htmlOutput += '</ul>'; // End with the closing unordered list tag

    // Assuming you have an element with id="list-container" in your HTML
    document.getElementById('prods').innerHTML = htmlOutput
  }

  
