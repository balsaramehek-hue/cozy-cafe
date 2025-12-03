// Get cart from localStorage
let cart = JSON.parse(localStorage.getItem('cart')) || [];

const orderSummary = document.getElementById('order-summary');
const orderTotal = document.getElementById('order-total');

function displayOrder(){
    orderSummary.innerHTML = '';
    let total = 0;
    if(cart.length === 0){
        orderSummary.innerHTML = '<p>Your cart is empty!</p>';
        orderTotal.textContent = `Total: $0.00`;
        return;
    }
    cart.forEach(product => {
        const p = document.createElement('p');
        p.textContent = `${product.item} x${product.quantity} - $${(product.price * product.quantity).toFixed(2)}`;
        orderSummary.appendChild(p);
        total += product.price * product.quantity;
    });
    orderTotal.textContent = `Total: $${total.toFixed(2)}`;
}
displayOrder();

// Handle payment submission
document.getElementById('paymentForm').addEventListener('submit', function(e){
    e.preventDefault();
    if(cart.length === 0){
        alert("Cart is empty!");
        return;
    }
    // Simulate payment success
    alert('Payment Successful! Thank you for your order.');
    // Clear cart
    localStorage.removeItem('cart');
    // Redirect back to main page
    window.location.href = 'index.html';
});
