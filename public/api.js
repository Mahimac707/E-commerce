document.addEventListener("DOMContentLoaded", async () => {
    try {
      const res = await fetch("https://api.escuelajs.co/api/v1/products");
      const data = await res.json();
      const productContainer = document.getElementById("productContainer");
      productContainer.innerHTML = "";

      data.slice(0, 12).forEach(product => {
        const card = document.createElement("div");
        card.className = "product-card";

        card.innerHTML = `
          <div class="product-top">
            <a href="/description/${product.id}">
              <img src="${product.images[0]}" alt="${product.title}">
            </a>
            <div class="overlay-right">
              <button type="button" class="btn1" title="Quick Shop">
                <i class="fa-solid fa-eye"></i>
              </button>
              <button type="button" class="btn1" title="Favorite">
                <i class="fa-solid fa-heart-pulse"></i>
              </button>
              <button type="button" class="btn1" title="Add to cart">
                <i class="fa-solid fa-basket-shopping"></i>
              </button>
            </div>
          </div>
          <div class="product-bottom">
            <div class="icon">
              <i class="fa-solid fa-star"></i>
              <i class="fa-solid fa-star"></i>
              <i class="fa-solid fa-star"></i>
              <i class="fa-solid fa-star"></i>
              <i class="fa-solid fa-star-half-stroke"></i>
            </div>
            <h3>${product.title}</h3>
            <h5>$${product.price}</h5>
          </div>
        `;

        productContainer.appendChild(card);
      });
    } catch (error) {
      console.error("Error fetching products:", error);
    }
  });