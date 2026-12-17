import {cart} from "../../data/cart.js";
import { products } from "../../data/products.js";
import { deliveryOptions } from "../../data/deliveryOptions.js";
export function renderPaymentSummary(){
    let totalItems=0;
    let totalPriceCents=0;
    let totalDeliveryPriceCents=0;
    cart.forEach((cartItem) => {
        totalItems += cartItem.quantity;
        products.forEach((product)=>{
            if(product.id===cartItem.productId){
                totalPriceCents+=(cartItem.quantity)*(product.priceCents);
                totalDeliveryPriceCents+=deliveryOptions[(Number(cartItem.deliveryOptionId)-1)].priceCents;
            }
        })
    });
    let totalPrice=((totalPriceCents +totalDeliveryPriceCents)/100).toFixed(2);
    document.querySelector('.payment-summary').innerHTML=
        `<div class="payment-summary-title">
            Order Summary
          </div>

          <div class="payment-summary-row">
            <div>Items (${totalItems}):</div>
            <div class="payment-summary-money">$${((totalPriceCents)/100).toFixed(2)}</div>
          </div>

          <div class="payment-summary-row">
            <div>Shipping &amp; handling:</div>
            <div class="payment-summary-money">$${((totalDeliveryPriceCents)/100).toFixed(2)}</div>
          </div>

          <div class="payment-summary-row subtotal-row">
            <div>Total before tax:</div>
            <div class="payment-summary-money">$${((totalPriceCents +totalDeliveryPriceCents)/100).toFixed(2)}</div>
          </div>

          <div class="payment-summary-row">
            <div>Estimated tax (10%):</div>
            <div class="payment-summary-money">$${((totalPriceCents +totalDeliveryPriceCents)/1000).toFixed(2)}</div>
          </div>

          <div class="payment-summary-row total-row">
            <div>Order total:</div>
            <div class="payment-summary-money">$${(((totalPriceCents +totalDeliveryPriceCents)/100)+((totalPriceCents +totalDeliveryPriceCents)/1000)).toFixed(2)}</div>
          </div>

          <button class="place-order-button button-primary">
            Place your order
          </button>
        `
}