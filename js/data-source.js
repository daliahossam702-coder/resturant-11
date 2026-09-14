function loadRestaurantData() {
  return fetch("data.json").then((response) => {
    if (!response.ok) throw new Error("failed to load data.json");
    return response.json();
  });
}