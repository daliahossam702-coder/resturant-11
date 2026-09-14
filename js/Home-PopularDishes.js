const PopularMenu = document.getElementById("PopularMenu");

fetch("https://mocki.io/v1/30a66682-98b6-47ff-9a8a-09c56d44a1f7")
  .then(response => {
    if (!response.ok) {
      throw new Error("http error! status:${response.status}")
    }
    return response.json();
  })
  .then(data => {

    const menu = data.menu;

    const Populardishes = menu
      .filter(item => item.isPopular === true)
      .slice(0, 3);

    Populardishes.forEach(item => {

      PopularMenu.innerHTML += `
        <div class="menu-card">

          <a href="dish.html?id=${item.id}" class="card-img-link">
            <img src="${item.image}" alt="${item.name}">
          </a>

          <div class="card-contant">

            <a href="dish.html?id=${item.id}" class="card-title-link"><h2>${item.name}</h2></a>

            <p class="card-description">
              ${item.description}
            </p>

            <div class="rating">
              ★★★★★
              <span>${item.rating}</span>
            </div>

            <div class="card-bottom">

              <span class="price">
                ${item.price} EGP
              </span>

              <a href="dish.html?id=${item.id}" class="order-btn">
                order now
              </a>

            </div>

          </div>
        </div>
      `;
    });

  })
  .catch(error => {
    console.log("Error:", error);
  });

// -------------------------------------------------------------------------------
const authArea = document.getElementById("authArea");
function updateAuthUI() {
  if (!authArea) {
    return;
  }
  restoreremmbereduser();
  const currentuser = getcurrentuser();
  if (!currentuser) {
    authArea.innerHTML = `
      <a href="login.html" class="btn btn-outline">Login</a>
      <a href="register.html"
      class="btn register-btn">register</a>`;
    return;
  }
  authArea.innerHTML = `<div class="user-area">
      <span class="user-name">Hello, ${currentuser.name}</span>
      <button id="HomelogoutBtn" class="btn btn-outline">Logout</button>
    </div>`;
 
  const logoutBtn = document.getElementById("HomelogoutBtn");
  if (logoutBtn) {
    logoutBtn.addEventListener("click", logout);

  }

}


updateAuthUI();