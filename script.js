const products = [
    { 
        id: 1, 
        name: "Mechanical Pro X", 
        category: "Клавитуры", 
        price: 3000, 
        image: 'Image/Клавиатуры/enhance-picRefiner-9c82e0-[problembo.com]'      
    }, 
    { 
        id: 2, 
        name: "Macbook", 
        category: "ноутбуки", 
        price: 10000,
        image: 'image/macbook.png'      
    },
    { 
        id: 3, 
        name: "AirPods", 
        category: "Наушники", 
        price: 100000,
        image: 'image/наушники.png'      
    }
]
function updateCartCount() {
    const cart = JSON.parse(localStorage.getItem('cart')) || [];
    const count = cart.reduce((sum, item) => sum + item.quantity, 0);
    document.querySelector('.cart-count').textContent = count;
}

function addToCart(productId) {
  const product = products.find(p => p.id === productId);
  if (!product) return;

  let cart = JSON.parse(localStorage.getItem('cart')) || [];
  const existingItem = cart.find(item => item.id === productId);

  if (existingItem) {
    existingItem.quantity += 1;
  } else {
    cart.push({
      ...product,
      quantity: 1
    });
  }

  localStorage.setItem('cart', JSON.stringify(cart));
  updateCartCount();
}
function createProductCard(product){
    return`
    <div class="products-grid">
     <div class="product-card" id="${product.id}">
                <div class="product-image">
                    <img src="${product.image}alt="${product.name}" class="product-image" loading="lazy">
                </div>
                <div class="product-info">
                    <div class="product-category">${product.category}</div>
                    <h3 class="product-title">${product.name}</h3>
                    <div class="product-price">${product.price.toLocaleString()} <span>4 500₽</span></div>
                    <div class="product-meta">
                    <div class="buttons">
                         <a href="products/Клавиатуры/product1.html"><button class="btn-podrobnee" style="font-size: 15px;">подробнее</button></a>
                        <button class="btn add-to-cart" style="padding: 8px 15px; font-size: 0.8rem;">В корзину</button>
                    </div>
                </div>
            </div>
          
    `
    

}
function renderProducts(productsToRender) { 
  const productList = document.querySelector('.products-grid');
  productList.innerHTML = "";  // очищаем старый список товаров

  // Для каждого товара создаём карточку и добавляем её в продукт-лист
  productsToRender.forEach(product => { 
    productList.innerHTML += createProductCard(product);
  });

  // Добавляем обработчики клика для кнопок "Добавить в корзину"
  document.querySelectorAll('.add-to-cart').forEach(button => {
    button.addEventListener('click', (e) => {
      // Получаем id товара из карточки, в которой нажали кнопку
      const productId = parseInt(e.target.closest('.product-card').dataset.id);
      addToCart(productId);
    });
  });
}


  renderProducts(products);
  // Обновляем счётчик корзины
  updateCartCount();



