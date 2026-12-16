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
    document.querySelector('.js-cart-quantity').innerHTML=cartSize;
  }
  saveToStorage();
  return cartSize;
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