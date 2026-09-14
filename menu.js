// // const FullMenu = document.getElementById("FullMenu");
// // const FilterChips = document.getElementById("FilterChips");

// // let allDishes = [];
// // let categories = [];
// // let activeCategoryId = "all";

// // function dishCardHTML(item) {
// //   return `
// //     <div class="menu-card">
// //       <a href="dish.html?id=${item.id}" class="card-img-link">
// //         <img src="${item.image}" alt="${item.name}">
// //       </a>
// //       <div class="card-contant">
// //         <a href="dish.html?id=${item.id}" class="card-title-link"><h2>${item.name}</h2></a>
// //         <p class="card-description">${item.description}</p>
// //         <div class="rating">★★★★★ <span>${item.rating}</span></div>
// //         <div class="card-bottom">
// //           <span class="price">${item.price} EGP</span>
// //           <a href="dish.html?id=${item.id}" class="order-btn">order now</a>
// //         </div>
// //       </div>
// //     </div>
// //   `;
// // }

// // function renderDishes() {
// //   const list =
// //     activeCategoryId === "all"
// //       ? allDishes
// //       : allDishes.filter((d) => d.categoryId === activeCategoryId);

// //   if (list.length === 0) {
// //     FullMenu.innerHTML = `<div class="menu-empty">There are currently no dishes in this category.</div>`;
// //     return;
// //   }

// //   FullMenu.innerHTML = list.map(dishCardHTML).join("");
// // }

// // function renderFilters() {
// //   const chips = [{ id: "all", name: "all" }, ...categories];

// //   FilterChips.innerHTML = chips
// //     .map(
// //       (c) =>
// //         `<button class="filter-chip ${c.id === activeCategoryId ? "active" : ""}" data-id="${c.id}">${c.name}</button>`
// //     )
// //     .join("");

// //   FilterChips.querySelectorAll(".filter-chip").forEach((btn) => {
// //     btn.addEventListener("click", () => {
// //       activeCategoryId = btn.dataset.id === "all" ? "all" : Number(btn.dataset.id);
// //       renderFilters();
// //       renderDishes();
// //     });
// //   });
// // }

// // FullMenu.innerHTML = `<div class="menu-loading">Loading the menu...</div>`;

// // loadRestaurantData()
// //   .then((data) => {
// //     allDishes = data.menu.filter((item) => item.isAvailable !== false);
// //     categories = data.categories || [];
// //     renderFilters();
// //     renderDishes();
// //   })
// //   .catch((error) => {
// //     console.log("Error:", error);
// //     FullMenu.innerHTML = `<div class="menu-empty">Failed to load the menu. Please try again later.</div>`;
// //   });

// const menucontainer = document.getElementById("menucontainer");
// const searchinput = document.getElementById("searchinput");
// const categoryfilter = document.getElementById("categoryfilter");
// const popularfilter = document.getElementById("popularfilter");
// const availablityfilter = document.getElementById("availablityfilter");
// const sortfilter = document.getElementById("sortfilter");
// const resetbtn = document.getElementById("resetbtn");
// const resultscount = document.getElementById("resultcount");
// const noresults = document.getElementById("noresults");

// let menu = [];
// let categories = [];


// async function getdata() {
//   try {
//     const response = await fetch("data.json");

//     if (!response.ok) {
//       throw new Error("failed to load data.json");
//     }

//     const data = await response.json();

//     console.log(data);

//     menu = data.menu;
//     categories = data.categories;

//     createcategoriesoptions();
//     displaymeals(menu);

//   } catch (error) {
//     console.log(error);

//     menucontainer.innerHTML = `
//       <p>failed to load menu</p>
//     `;
//   }
// }


// function createcategoriesoptions() {

//   categories.forEach(category => {

//     categoryfilter.innerHTML += `
//       <option value="${category.id}">
//         ${category.name}
//       </option>
//     `;

//   });

// }


// function displaymeals(meals) {

//   menucontainer.innerHTML = "";

//   if (meals.length === 0) {

//     noresults.classList.remove("hidden");

//     resultscount.textContent = "0 meals found";

//     return;
//   }

//   noresults.classList.add("hidden");

//   resultscount.textContent = `${meals.length} meals found`;


//   meals.forEach(meal => {

//     const category = categories.find(
//       category => category.id === meal.categoryId
//     );


//     menucontainer.innerHTML += `
//       <article class="menu-card">

//         <div class="image-wrapper">

//           <img
//             src="${meal.image}"
//             alt="${meal.name}"
//             class="meal-image"
//           >

//           ${
//             meal.isPopular
//               ? `
//                 <span class="popular-badge">
//                   Popular
//                 </span>
//               `
//               : ""
//           }

//           ${
//             !meal.isAvailable
//               ? `
//                 <span class="unavailable-badge">
//                   Not Available
//                 </span>
//               `
//               : ""
//           }

//         </div>

//         <div class="card-content">

//           <p calss =category-name">
//           ${category
//             ?category.name

//             :"unknown"
//           }
//           </p>
//           <h2>
//           ${meal.name} 
//           </h2>
//           <p class="card-description">
//           ${meal.description}
//           </p>
//           <div class ="rating">
//           <span class="stars">
          
//           </span>`;
//   });
// }


// getdata();

const menucontainer = document.getElementById("menucontainer");
const searchinput = document.getElementById("searchinput");
const categoryfilter = document.getElementById("categoryfilter");
const popularfilter = document.getElementById("popularfilter");
const availablityfilter = document.getElementById("availablityfilter");
const sortfilter = document.getElementById("sortfilter");
const resetbtn = document.getElementById("resetbtn");
const resultscount = document.getElementById("resultscount");
const noresults = document.getElementById("noresults");

let menu = [];
let categories = [];


// ================= Load Data =================

async function getdata() {

  try {

    const response = await fetch("data.json");

    if (!response.ok) {
      throw new Error("Failed to load data.json");
    }

    const data = await response.json();

    console.log(data);

    menu = data.menu;
    categories = data.categories;

    createcategoriesoptions();

    displaymeals(menu);

    
  } catch (error) {

    console.log(error);

    menucontainer.innerHTML = `
      <p>Failed to load menu</p>
    `;

  }

}


// ================= Categories =================

function createcategoriesoptions() {

  categories.forEach(category => {

    categoryfilter.innerHTML += `
      <option value="${category.id}">
        ${category.name}
      </option>
    `;

  });
}

// ================= Display Meals =================

function displaymeals(meals) {

  menucontainer.innerHTML = "";

  if (meals.length === 0) {

    noresults.classList.remove("hidden");

    resultscount.textContent = "0 meals found";

    return;

  }

  noresults.classList.add("hidden");

  resultscount.textContent = `${meals.length} meals found`;


  meals.forEach(meal => {

    const category = categories.find(
      category => category.id === meal.categoryId
    );


    menucontainer.innerHTML += `

      <article class="menu-card">

        <div class="image-wrapper">
 <a
              href="dish.html?id=${meal.id}">
          <img
            src="${meal.image}"
            alt="${meal.name}"
            class="meal-image"
          >
          </a>


          ${
            meal.isPopular
              ? `
                <span class="popular-badge">
                  Popular
                </span>
              `
              : ""
          }


          ${!meal.isAvailable
              ? `
                <span class="unavailable-badge">
                  Not Available
                </span>
              `
              : ""
          }

        </div>


        <div class="card-content">

          <p class="category-name">
            ${category ? category.name : "Unknown"}
          </p>


          <h2>
            ${meal.name}
          </h2>


          <p class="card-description">
            ${meal.description}
          </p>


          <div class="rating">

            <span class="stars">
              ★★★★★
            </span>

            <span class="rating-number">
              ${meal.rating}
            </span>

          </div>


          <div class="card-bottom">

            <span class="price">
              ${meal.price} EGP
            </span>


            <a
              href="dish.html?id=${meal.id}"
              class="details-btn">

              view details

            </a>

          </div>

        </div>

      </article>

    `;

  });

}


// ================= Apply Filters =================

function applyFilters() {
    const searchValue = searchinput.value
    .toLowerCase()
    .trim();
  const categoryValue = categoryfilter.value;
  const popularvalue =popularfilter.value;
  const Availabilityvalue = availablityfilter.value;
  let filteredMeals = [...menu];

  if (searchValue !== "") {

    filteredMeals = filteredMeals.filter(meal =>

      meal.name.toLowerCase().includes(searchValue)

    );

  }

if (categoryValue !== "all") {

  filteredMeals = filteredMeals.filter(meal =>
    String(meal.categoryId) === String(categoryValue)
  );

}

  
  if (popularvalue === "popular") {

    filteredMeals = filteredMeals.filter(meal =>
      meal.isPopular === true
    );

  }


  if (popularvalue === "regular") {

    filteredMeals = filteredMeals.filter(meal =>
      meal.isPopular === false
    );

  }

  // ==============availability=====================


   if (Availabilityvalue === "available") {

    filteredMeals = filteredMeals.filter(meal =>
      meal.isAvailable === true
    );

  }

  if (Availabilityvalue === "unavailable") {

    filteredMeals = filteredMeals.filter(meal =>
      meal.isAvailable === false
    );

  }

  // ================= Sorting =================

  const sortValue = sortfilter.value;
  if (sortValue === "price-low") {

    filteredMeals.sort(
      (a, b) => a.price - b.price
    );

  }


  if (sortValue === "price-high") {

    filteredMeals.sort(
      (a, b) => b.price - a.price
    );

  }

  if (sortValue === "rating-high") {

    filteredMeals.sort(
      (a, b) => b.rating - a.rating
    );

  }

  if (sortValue === "name") {

    filteredMeals.sort(
      (a, b) =>
        a.name.localeCompare(b.name)
    );

  }


  displaymeals(filteredMeals);

}


// ================= Events =================



searchinput.addEventListener(
  "input",
  applyFilters
);




categoryfilter.addEventListener(
  "change",
  applyFilters
);




popularfilter.addEventListener(
  "change",
  applyFilters
);


availablityfilter.addEventListener(
  "change",
  applyFilters
);


sortfilter.addEventListener(
  "change",
  applyFilters
);


// ================= Reset =================

resetbtn.addEventListener(
  "click",
  () => {

    searchinput.value = "";

    categoryfilter.value = "all";

    popularfilter.value = "all";

    availablityfilter.value = "all";

    sortfilter.value = "default";

    displaymeals(menu);

  }
);


getdata();