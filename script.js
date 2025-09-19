const cartBtn = document.getElementById('cartBtn');
const cartSection = document.getElementById('cart');
const cartItemsList = document.getElementById('cartItems');
const cartTotal = document.getElementById('cartTotal');
const cartCount = document.getElementById('cartCount');

let cart = [];

document.querySelectorAll('.addBtn').forEach(button => {
  button.addEventListener('click', () => {
    const product = button.parentElement;
    const id = product.dataset.id;
    const name = product.dataset.name;
    const price = parseInt(product.dataset.price);

    cart.push({ id, name, price });
    updateCart();
  });
});

cartBtn.addEventListener('click', () => {
  cartSection.classList.toggle('hidden');
});

function updateCart() {
  cartItemsList.innerHTML = '';
  let total = 0;

  cart.forEach(item => {
    const li = document.createElement('li');
    li.textContent = `${item.name} - ₹${item.price}`;
    cartItemsList.appendChild(li);
    total += item.price;
  });

  cartTotal.textContent = total;
  cartCount.textContent = cart.length;
}
