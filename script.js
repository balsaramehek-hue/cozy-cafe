document.addEventListener("DOMContentLoaded", function() {
  // Hamburger menu
  const hamburger = document.getElementById('hamburger');
  const navLinks = document.getElementById('nav-links');
  hamburger.addEventListener('click', () => {
    navLinks.style.display = navLinks.style.display === 'flex' ? 'none' : 'flex';
  });

  // Cart elements
  let cart = [];
  const cartIcon = document.getElementById('cart-icon');
  const cartDropdown = document.getElementById('cart-dropdown');
  const cartItemsUl = document.getElementById('cart-items');
  const cartCount = document.getElementById('cart-count');
  const cartTotal = document.getElementById('cart-total');
  const checkoutBtn = document.getElementById('checkout');

  // Toggle cart dropdown
  cartIcon.addEventListener('click', () => {
    cartDropdown.style.display = cartDropdown.style.display === 'block' ? 'none' : 'block';
  });

  // Add item to cart
  window.addToCart = function(item, price){
    const existingItem = cart.find(product => product.item === item);
    if(existingItem){
      existingItem.quantity += 1;
    } else {
      cart.push({item, price, quantity: 1});
    }
    updateCart();
  }

  // Remove item from cart
  window.removeFromCart = function(index){
    cart.splice(index,1);
    updateCart();
  }

  // Update cart UI
  function updateCart(){
    cartItemsUl.innerHTML = '';
    let total = 0;
    cart.forEach((product, index) => {
      const li = document.createElement('li');
      li.innerHTML = `${product.item} x${product.quantity} - $${(product.price * product.quantity).toFixed(2)} <button onclick="removeFromCart(${index})">Remove</button>`;
      cartItemsUl.appendChild(li);
      total += product.price * product.quantity;
    });
    cartCount.textContent = cart.reduce((sum, p) => sum + p.quantity, 0);
    cartTotal.textContent = `Total: $${total.toFixed(2)}`;
    // Save cart in localStorage for payment page
    localStorage.setItem('cart', JSON.stringify(cart));
  }

  // Checkout button -> go to payment page
  checkoutBtn.addEventListener('click', () => {
    if(cart.length === 0){
      alert("Your cart is empty!");
      return;
    }
    // Cart is already saved in localStorage
    window.location.href = "payment.html";
  });

  // Contact form
  document.getElementById("contactForm").addEventListener("submit", function(e){
    e.preventDefault();
    const name = document.getElementById("name").value;
    alert(`Thank you, ${name}! Your message has been sent.`);
    document.getElementById("contactForm").reset();
  });
});
