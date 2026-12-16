import {products} from '../data/products.js';
import {cart,removeFromCart,saveToStorage,updateDeliveryOption} from '../data/cart.js';
import { updateCartQuantity } from '../data/cart.js';
import dayjs from 'https://unpkg.com/supersimpledev@8.5.0/dayjs/esm/index.js';
import { deliveryOptions } from '../data/deliveryOptions.js';


let cartSize=updateCartQuantity();
document.querySelector('.return-to-home-link').innerHTML=`${cartSize} items`;
let cartSummaryHTML='';
cart.forEach((addedItem)=>{
    let addedProduct;
    products.forEach((item)=>{
        if(item.id===addedItem.productId){
            addedProduct=item;
        }
    });
    if (!addedProduct) {
        console.error('Product not found:', addedItem.productId);
        return;
    }
    const deliveryOptionId=addedItem.deliveryOptionId;
    let deliveryOption;
    deliveryOptions.forEach((option)=>{
      if(deliveryOptionId===option.id){
        deliveryOption=option;
      }
    })
    const today=dayjs();
    const deliveryDate=today.add(deliveryOption.deliveryDays,'days')
    const dateString=deliveryDate.format('dddd, MMMM D');
    cartSummaryHTML+=`
        <div class="cart-item-container js-cart-item-container-${addedItem.productId}">
            <div class="delivery-date js-delivery-date-${addedItem.productId}">
              Delivery date: ${dateString} 
            </div>

            <div class="cart-item-details-grid">
              <img class="product-image"
                src="${addedProduct.image}">

              <div class="cart-item-details">
                <div class="product-name">
                  ${addedProduct.name}
                </div>
                <div class="product-price">
                  $${(addedProduct.priceCents / 100).toFixed(2)}
                </div>
                <div class="product-quantity">
                  <span>
                    Quantity: <span class="quantity-label">${addedItem.quantity}</span>
                  </span>
                  <span class="update-quantity-link link-primary">
                    Update
                  </span>
                  <span class="delete-quantity-link link-primary js-delete-link" data-product-id="${addedItem.productId}">
                    Delete
                  </span>
                </div>
              </div>

              <div class="delivery-options">
                <div class="delivery-options-title">
                  Choose a delivery option:
                </div>
                ${deliveryOptionsHTML(addedItem)}
              </div>
            </div>
          </div>`
})
document.querySelector('.order-summary').innerHTML = cartSummaryHTML;
function deliveryOptionsHTML(addedItem){
  let html='';
  deliveryOptions.forEach((deliveryOption)=>{
    const today=dayjs();
    const deliveryDate=today.add(deliveryOption.deliveryDays,'days')
    const dateString=deliveryDate.format('dddd, MMMM D');
    const priceString=deliveryOption.priceCents===0 ? 'FREE': `$${(deliveryOption.priceCents/100).toFixed(2)} -`;
    const isChecked=deliveryOption.id===addedItem.deliveryOptionId;
    html +=`
            <div class="delivery-option js-delivery-option"
              data-product-id="${addedItem.productId}"
              data-delivery-option-id="${deliveryOption.id}">
              <input type="radio" ${isChecked ? 'checked' : ''}
                class="delivery-option-input"
                name="delivery-option-${addedItem.productId}">
              <div>
                <div class="delivery-option-date">
                  ${dateString}
                </div>
                <div class="delivery-option-price">
                  ${priceString} Shipping
                </div>
              </div>
            </div>
            `
  })
  return html;
}
document.querySelectorAll('.js-delete-link').forEach((link)=>{
  link.addEventListener('click',()=>{
    const productId= link.dataset.productId;
    removeFromCart(productId);
    
    const container = document.querySelector(`.js-cart-item-container-${productId}`);
    let cartSize=updateCartQuantity();
    document.querySelector('.return-to-home-link').innerHTML=`${cartSize} items`;
    container.remove();
  })
})

document.querySelectorAll('.js-delivery-option').forEach((element)=>{
  element.addEventListener('click',()=>{
    const {productId,deliveryOptionId}=element.dataset;
    updateDeliveryOption(productId,deliveryOptionId);
    const deliveryOption = deliveryOptions.find(
      (option) => option.id === deliveryOptionId
    );
    const today=dayjs();
    const deliveryDate=today.add(deliveryOption.deliveryDays,'days')
    const dateString=deliveryDate.format('dddd, MMMM D');
    document.querySelector(`.js-delivery-date-${productId}`).innerHTML=`Delivery date: ${dateString} `
  })
})
window.addEventListener('pageshow', (event) => {
  const nav = performance.getEntriesByType('navigation')[0];
  if (event.persisted || (nav && nav.type === 'back_forward')) {
    location.reload();
  }
});