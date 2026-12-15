
let productsHTML='';

products.forEach((product)=>{
    productsHTML +=`
        <div class="product-container">
          <div class="product-image-container">
            <img class="product-image"
              src="${product.image}">
          </div>

          <div class="product-name limit-text-to-2-lines">
            ${product.name}
          </div>

          <div class="product-rating-container">
            <img class="product-rating-stars"
              src="images/ratings/rating-${product.rating.stars*10}.png">
            <div class="product-rating-count link-primary">
              ${product.rating.count}
            </div>
          </div>

          <div class="product-price">
            $${(product.priceCents/100).toFixed(2)}
          </div>

          <div class="product-quantity-container" >
            <select data-quantity-container="${product.id}">
              <option selected value="1">1</option>
              <option value="2">2</option>
              <option value="3">3</option>
              <option value="4">4</option>
              <option value="5">5</option>
              <option value="6">6</option>
              <option value="7">7</option>
              <option value="8">8</option>
              <option value="9">9</option>
              <option value="10">10</option>
            </select>
          </div>

          <div class="product-spacer"></div>

          <div class="added-to-cart js-added-to-cart" data-added-id="${product.id}">
            <img src="images/icons/checkmark.png">
            Added
          </div>

          <button class="add-to-cart-button button-primary js-add-to-cart" data-product-id="${product.id}">
            Add to Cart
          </button>
        </div>`
});
document.querySelector('.js-products-grid').innerHTML=productsHTML;
const addedTimeouts = {};
document.querySelectorAll('.js-add-to-cart').forEach((button)=>{
  button.addEventListener('click',()=>{
    const productId= button.dataset.productId;
    clearTimeout(addedTimeouts[productId]); 

    const quantitySelector = document.querySelector(`[data-quantity-container="${productId}"]`);
    const quantity = Number(quantitySelector.value);
    let isproductthere = false;
    cart.forEach((item)=>{
      if(item.productId===productId){
        isproductthere=true;
        item.quantity +=quantity;
      }
    });
    if(isproductthere===false){
      cart.push({
        productId:productId,
        quantity:quantity
      });
    }
    saveToStorage();  
    document.querySelector(`[data-added-id="${productId}"]`).style.opacity=1;
    addedTimeouts[productId]=setTimeout(()=>{
      document.querySelector(`[data-added-id="${productId}"]`).style.opacity=0;
    },2000);
    let cartSize=0;
    cart.forEach((item)=>{
      cartSize+=item.quantity;
      
    });
    document.querySelector('.js-cart-quantity').innerHTML=cartSize;
    console.log(cart);
  })
});