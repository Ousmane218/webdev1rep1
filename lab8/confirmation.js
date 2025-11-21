const params = new URLSearchParams(window.location.search);

const name = params.get("name");
const type = params.get("type");
const size = params.get("size");
const toppings = params.getAll("toppings");
const quantity = parseInt(params.get("quantity")) || 1;
const instructions = params.get("instructions") || "None";

const sizePrices = { Small: 8, Medium: 12, Large: 16 };
const toppingPrices = {
  "Extra Cheese": 2,
  "Mushrooms": 1.5,
  "Olives": 1.5,
  "Peppers": 1
};

const basePrice = sizePrices[size] * quantity;
const toppingCost = toppings.reduce((sum, t) => sum + toppingPrices[t], 0) * quantity;
const total = basePrice + toppingCost;

const summary = document.getElementById("summary");

summary.innerHTML = `
  <p><strong>Name:</strong> ${name}</p>
  <p><strong>Pizza Type:</strong> ${type}</p>
  <p><strong>Size:</strong> ${size}</p>
  <p><strong>Toppings:</strong> ${toppings.length ? toppings.join(", ") : "None"}</p>
  <p><strong>Quantity:</strong> ${quantity}</p>
  <p><strong>Delivery Instructions:</strong> ${instructions}</p>
  <hr>
  <p><strong>Base Price:</strong> $${basePrice.toFixed(2)}</p>
  <p><strong>Toppings Cost:</strong> $${toppingCost.toFixed(2)}</p>
  <p><strong>Total Price:</strong> $${total.toFixed(2)}</p>
  <p>Estimated delivery time: <strong>30 minutes</strong></p>
`;
