import { AppConfig } from "./singletons/AppConfig.js";
import { BankServer } from "./singletons/BankServer.js";
import { ShoppingCartManager } from "./singletons/ShoppingCartManager.js";
import { RideManager } from "./singletons/RideManager.js";

// Food Delivery
const appConfig = new AppConfig();
document.getElementById("tax-btn").addEventListener("click", () => {
    document.getElementById("food-output").innerText = appConfig.setTax(0.10);
});
document.getElementById("discount-btn").addEventListener("click", () => {
    document.getElementById("food-output").innerText = appConfig.setDiscount(0.20);
});
document.getElementById("calc-price-btn").addEventListener("click", () => {
    document.getElementById("food-output").innerText = appConfig.calculatePrice(100);
});

// Banking
const bankServer = new BankServer();
document.getElementById("deposit-btn").addEventListener("click", () => {
    document.getElementById("bank-output").innerText = bankServer.deposit(500);
});
document.getElementById("withdraw-btn").addEventListener("click", () => {
    document.getElementById("bank-output").innerText = bankServer.withdraw(200);
});
document.getElementById("show-trans-btn").addEventListener("click", () => {
    document.getElementById("bank-output").innerText = bankServer.showTransactions();
});

// E-commerce
const cart = new ShoppingCartManager();
document.getElementById("add-laptop-btn").addEventListener("click", () => {
    document.getElementById("cart-output").innerText = cart.addItem("Laptop ₹50,000");
});
document.getElementById("add-phone-btn").addEventListener("click", () => {
    document.getElementById("cart-output").innerText = cart.addItem("Phone ₹20,000");
});
document.getElementById("remove-phone-btn").addEventListener("click", () => {
    document.getElementById("cart-output").innerText = cart.removeItem("Phone ₹20,000");
});
document.getElementById("show-cart-btn").addEventListener("click", () => {
    document.getElementById("cart-output").innerText = cart.showCart();
});

// Ride-Hailing
const rideManager = new RideManager();
document.getElementById("start-ride-btn").addEventListener("click", () => {
    document.getElementById("ride-output").innerText = rideManager.startRide("Home → Office ₹200");
});
document.getElementById("end-ride-btn").addEventListener("click", () => {
    document.getElementById("ride-output").innerText = rideManager.endRide("Home → Office ₹200");
});
