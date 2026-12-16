export let cart = JSON.parse(localStorage.getItem('cart')) || [];

export function saveToStorage() {
  localStorage.setItem('cart', JSON.stringify(cart));
}
export function updateCartQuantity(){
  let cartSize=0;
  cart.forEach((item)=>{
    cartSize+=item.quantity;  
  });
  if(document.querySelector('.js-cart-quantity')){
    if(cartSize!==0) {
      document.querySelector('.js-cart-quantity').innerHTML=cartSize;
    }
    else {
      document.querySelector('.js-cart-quantity').innerHTML='';
    }
  }
  saveToStorage();
  return cartSize;
}
export function addToCart(productId){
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
      quantity:quantity,
      deliveryOptionId:'1'
    });
  }
}
export function updateDeliveryOption(productId,deliveryOptionId){
  let matchingItem;
  cart.forEach((cartItem)=>{
    if(productId===cartItem.productId){
      matchingItem=cartItem;
    }
  });
  matchingItem.deliveryOptionId=deliveryOptionId;
  saveToStorage();
}
export function removeFromCart(productId){
  const newCart=[];
  cart.forEach((cartItem)=>{
    if(cartItem.productId!==productId){
      newCart.push(cartItem)
    }
  });
  cart=newCart;
  saveToStorage();
}