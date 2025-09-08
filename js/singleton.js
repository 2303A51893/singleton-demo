// 🍔 Food Delivery App
class FoodApp {
  constructor() {
    if (FoodApp.instance) return FoodApp.instance;
    this.tax = 0.05;
    this.discount = 0.0;
    FoodApp.instance = this;
  }

  setTax(rate) {
    this.tax = rate;
    this.show(`Tax set to ${rate * 100}%`);
  }

  setDiscount(discount) {
    this.discount = discount;
    this.show(`Discount set to ${discount * 100}%`);
  }

  calculatePrice(basePrice) {
    const price = basePrice + basePrice * this.tax - basePrice * this.discount;
    this.show(`Final Price for ₹${basePrice} = ₹${price}`);
  }

  show(msg) {
    document.getElementById("food-output").innerText = msg;
  }

  static getInstance() {
    return new FoodApp();
  }
}

// 🏦 Banking App
class BankServer {
  constructor() {
    if (BankServer.instance) return BankServer.instance;
    this.balance = 1000;
    this.transactions = [];
    BankServer.instance = this;
  }

  deposit(amount) {
    this.balance += amount;
    this.transactions.push(`Deposited ₹${amount}`);
    this.show(`Balance: ₹${this.balance}`);
  }

  withdraw(amount) {
    if (this.balance >= amount) {
      this.balance -= amount;
      this.transactions.push(`Withdrew ₹${amount}`);
      this.show(`Balance: ₹${this.balance}`);
    } else {
      this.show("Insufficient balance!");
    }
  }

  showTransactions() {
    this.show(this.transactions.join(", ") || "No transactions yet.");
  }

  show(msg) {
    document.getElementById("bank-output").innerText = msg;
  }

  static getInstance() {
    return new BankServer();
  }
}

// 🛒 E-commerce Cart
class CartManager {
  constructor() {
    if (CartManager.instance) return CartManager.instance;
    this.items = [];
    CartManager.instance = this;
  }

  addItem(name, price) {
    this.items.push({ name, price });
    this.show(`${name} added. Total items: ${this.items.length}`);
  }

  removeItem(name) {
    this.items = this.items.filter(item => item.name !== name);
    this.show(`${name} removed. Total items: ${this.items.length}`);
  }

  showCart() {
    if (this.items.length === 0) {
      this.show("Cart is empty.");
    } else {
      const list = this.items.map(i => `${i.name} (₹${i.price})`).join(", ");
      this.show("Cart: " + list);
    }
  }

  show(msg) {
    document.getElementById("cart-output").innerText = msg;
  }

  static getInstance() {
    return new CartManager();
  }
}

// 🚖 Ride-Hailing
class RideManager {
  constructor() {
    if (RideManager.instance) return RideManager.instance;
    this.activeRide = null;
    RideManager.instance = this;
  }

  startRide(route, fare) {
    if (this.activeRide) {
      this.show("Ride already active!");
    } else {
      this.activeRide = { route, fare };
      this.show(`Ride started: ${route}, Fare: ₹${fare}`);
    }
  }

  endRide() {
    if (this.activeRide) {
      this.show(`Ride ended. Paid ₹${this.activeRide.fare}`);
      this.activeRide = null;
    } else {
      this.show("No active ride.");
    }
  }

  show(msg) {
    document.getElementById("ride-output").innerText = msg;
  }

  static getInstance() {
    return new RideManager();
  }
}
