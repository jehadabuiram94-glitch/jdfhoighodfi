function getCart() {
    return JSON.parse(localStorage.getItem("cart")) || [];
}

function updateCartCount() {
    const el = document.getElementById("cart-count");
    if (el) el.innerText = getCart().reduce((n, item) => n + (item.quantity || 1), 0);
}

function addToCart(product) {
    const cart = getCart();
    const existing = cart.find(item => item.id === product.id);
    if (existing) existing.quantity = (existing.quantity || 1) + 1;
    else cart.push({ ...product, quantity: 1 });
    localStorage.setItem("cart", JSON.stringify(cart));
    updateCartCount();
}

// صورة بديلة لأي صورة غير موجودة
document.querySelectorAll(".product-card img").forEach(img => {
    img.onerror = () => { img.onerror = null; img.src = "./imgs/placeholder.svg"; };
    if (img.complete && !img.naturalWidth) img.onerror();
});

document.querySelectorAll(".add-to-card[data-id]").forEach(button => {
    button.onclick = () => addToCart(products.find(p => p.id === Number(button.dataset.id)));
});

updateCartCount();
