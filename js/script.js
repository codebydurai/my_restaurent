function bookTable(e) {
  e.preventDefault();

  const name = document.getElementById('name').value;
  const date = document.getElementById('date').value;
  const time = document.getElementById('time').value;

  alert(`Thank you ${name}! Your table is booked on ${date} at ${time}.`);

  e.target.reset();
}
let cartCount = 0;
let cartTotal = 0;

document.addEventListener("DOMContentLoaded", () => {
  const buttons = document.querySelectorAll(".buy-btn");

  buttons.forEach(button => {
    button.addEventListener("click", () => {
      const price = parseInt(button.dataset.price);

      cartCount++;
      cartTotal += price;

      document.getElementById("cart-count").innerText = cartCount;
      document.getElementById("cart-total").innerText = cartTotal;
    });
  });
});
