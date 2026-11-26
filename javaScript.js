const productNameInput = document.getElementById("product-name");
const productPriceInput = document.getElementById("product-price");
const addProductButton = document.getElementById("add-product");
const cart = document.getElementById("cart");
const totalPriceSpan = document.getElementById("total-price");

let totalPrice = 0;
// Function to update the total price
function updateTotalPrice(amount) {
  totalPrice += amount;
  totalPriceSpan.textContent = totalPrice.toFixed(2);
}
// Function to remove an item
function removeItem(event) {
  const item = event.target.closest("li");
  const price = parseFloat(item.dataset.price);
  updateTotalPrice(-price);
  item.remove();
}
addProductButton.addEventListener("click", function () {
  const name = productNameInput.value.trim();
  const price = parseFloat(productPriceInput.value);
  // validation: stop if the input is bad
  if (name === "" || isNaN(price) || price <= 0) {
    alert("Please enter a product name and a valid price greater than 0.");
    return;
  }
  //create a new list in memory
  const li = document.createElement("li");
  li.classList.add("cart-item");
  li.dataset.price = price;

  li.textContent = `${name} - $${price}`;
  cart.appendChild(li);

  //remove Button and connect the button
  const removeButton = document.createElement("button");
  removeButton.textContent = "Remove";
  removeButton.addEventListener("click", removeItem);
  li.appendChild(removeButton);
  updateTotalPrice(price);
});
