const productsContainer = document.getElementById("productsContainer");

function displayProducts(productsToDisplay) {

    productsContainer.innerHTML = "";

    productsToDisplay.forEach(product => {

        const card = document.createElement("div");

        card.classList.add("product-card");

        card.innerHTML = `
            <img src="${product.Image}" alt="${product.name}">

            <h3>${product.name}</h3>

            <p>${product.description}</p>

            <strong>$${product.price}</strong>

            <button class="add-to-card">
                أضف إلى السلة
                <i class="fa-solid fa-cart-shopping"></i>
            </button>
        `;

        productsContainer.appendChild(card);

        card.querySelector("img").onerror = function () {
            this.onerror = null;
            this.src = "./imgs/placeholder.svg";
        };

        card.querySelector(".add-to-card").onclick = () => addToCart(product);
    });
}

displayProducts(products);
