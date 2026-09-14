const params = new URLSearchParams(window.location.search);
const dishId = Number(params.get("id"));

const DetailWrap = document.getElementById("DishDetail");
const CrumbName = document.getElementById("CrumbName");
const RelatedWrap = document.getElementById("RelatedDishes");
const ReviewsWrap = document.getElementById("DishReviews");

let qty = 1;

function renderNotFound() {
  DetailWrap.innerHTML = `
    <div class="not-found-box">
      <h1>Dish Not Found</h1>
      <p>The dish you're looking for is not available, it may have been removed from the menu.</p>
      <a href="menu.html" class="btn primary-btn">Back to Menu</a>
    </div>
  `;
}

function renderDish(dish, categoryName) {
  CrumbName.textContent = dish.name;

  const ingredientsList = Array.isArray(dish.ingredients) && dish.ingredients.length
    ? dish.ingredients.join(", ")
    : "Not specified";

  DetailWrap.innerHTML = `
    <div class="dish-detail-img">
      <img src="${dish.image}" alt="${dish.name}">
    </div>

    <div class="dish-detail-info">
      <span class="dish-badge">${categoryName || "Menu"}</span>
      <h1>${dish.name}</h1>
      <span class="rating">★★★★★ <span>${dish.rating} rating</span></span>
      <p class="dish-detail-desc">${dish.description}</p>

      <ul class="dish-meta-list">
        <li><i class="fa-solid fa-leaf"></i> <strong>Ingredients:</strong> <span>${ingredientsList}</span></li>
        ${dish.calories ? `<li><i class="fa-solid fa-fire"></i> <strong>Calories:</strong> <span>${dish.calories} kcal</span></li>` : ""}
      </ul>

      ${dish.isAvailable === false ? `<p class="dish-not-available">Currently unavailable</p>` : ""}

      <span class="dish-detail-price">${dish.price} EGP</span>

      <div class="qty-box">
        <button id="qtyMinus" type="button">-</button>
        <span id="qtyValue">1</span>
        <button id="qtyPlus" type="button">+</button>
      </div>

    <a href="#" class="btn primary-btn" id="addToCart">
  Add to Cart <i class="fa-solid fa-cart-shopping"></i>
</a>
    </div>
  `;

  document.getElementById("qtyPlus").addEventListener("click", () => {
    qty++;
    document.getElementById("qtyValue").textContent = qty;
  });

  document.getElementById("qtyMinus").addEventListener("click", () => {
    if (qty > 1) qty--;
    document.getElementById("qtyValue").textContent = qty;
  });

 document.getElementById("addToCart").addEventListener("click", (e) => {
  e.preventDefault();

  if (window.FLCart) {
    window.FLCart.addItem(
      { id: dish.id, name: dish.name, price: dish.price, image: dish.image },
      qty
    );
  }
});
}

function renderRelated(allMenu, categories, currentDish) {
  if (!RelatedWrap) return;

  const related = allMenu
    .filter((item) => item.categoryId === currentDish.categoryId && item.id !== currentDish.id)
    .slice(0, 3);

  if (!related.length) {
    RelatedWrap.innerHTML = "";
    return;
  }

  const cardsHtml = related.map((meal) => {
    const category = categories.find((c) => c.id === meal.categoryId);

    return `
      <article class="menu-card">
        <div class="image-wrapper">
          <a href="dish.html?id=${meal.id}">
            <img src="${meal.image}" alt="${meal.name}" class="meal-image">
          </a>
          ${meal.isPopular ? `<span class="popular-badge">Popular</span>` : ""}
          ${!meal.isAvailable ? `<span class="unavailable-badge">Not Available</span>` : ""}
        </div>

        <div class="card-content">
          <p class="category-name">${category ? category.name : "Unknown"}</p>
          <h2>${meal.name}</h2>
          <p class="card-description">${meal.description}</p>

          <div class="rating">
            <span class="stars">★★★★★</span>
            <span class="rating-number">${meal.rating}</span>
          </div>

          <div class="card-bottom">
            <span class="price">${meal.price} EGP</span>
            <a href="dish.html?id=${meal.id}" class="details-btn">view details</a>
          </div>
        </div>
      </article>
    `;
  }).join("");

  RelatedWrap.innerHTML = `
    <h2 class="section-title">Related Dishes</h2>
    <div class="related-grid">${cardsHtml}</div>
  `;
}

function renderReviews(reviews) {
  if (!ReviewsWrap) return;

  const list = (reviews || []).slice(0, 4);

  if (!list.length) {
    ReviewsWrap.innerHTML = "";
    return;
  }

  const reviewsHtml = list.map((review) => `
    <div class="review-card">
      <div class="review-top">
        <span class="review-avatar">${review.userName.charAt(0)}</span>
        <div>
          <h4>${review.userName}</h4>
          <span class="review-stars">${"★".repeat(review.rating)}${"☆".repeat(5 - review.rating)}</span>
        </div>
        <span class="review-date">${review.date}</span>
      </div>
      <p class="review-comment">${review.comment}</p>
    </div>
  `).join("");

  ReviewsWrap.innerHTML = `
    <h2 class="section-title">Customer Reviews</h2>
    <div class="reviews-grid">${reviewsHtml}</div>
  `;
}

loadRestaurantData()
  .then((data) => {
    const dish = data.menu.find((item) => item.id === dishId);

    if (!dish) {
      renderNotFound();
      return;
    }

    const category = (data.categories || []).find((c) => c.id === dish.categoryId);
    renderDish(dish, category ? category.name : "");
    renderRelated(data.menu, data.categories || [], dish);
    renderReviews(data.reviews || []);
  })
  .catch((error) => {
    console.log("Error:", error);
    renderNotFound();
  });
