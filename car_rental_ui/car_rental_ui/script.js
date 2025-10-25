const cars = [
  { name: "Toyota", model: "Camry", price: "₹5,500", available: true },
  { name: "Honda", model: "Civic", price: "₹5,000", available: true },
  { name: "Ford", model: "Mustang", price: "₹9,500", available: true },
  { name: "Tesla", model: "Model 3", price: "₹12,000", available: false },
  { name: "BMW", model: "X5", price: "₹10,500", available: true },
  { name: "Mercedes", model: "C-Class", price: "₹11,000", available: true }
];

const grid = document.getElementById("carGrid");

cars.forEach(car => {
  const card = document.createElement("div");
  card.className = "car-card";

  card.innerHTML = `
    <h3 class="car-name">${car.name}</h3>
    <p class="car-model">${car.model}</p>
    <div class="car-image">
      <svg xmlns="http://www.w3.org/2000/svg" width="48" height="48" fill="#0096c7" viewBox="0 0 24 24"><path d="M18 6h-2.81l-2-2H8.81l-2 2H4a2 2 0 0 0-2 2v10h2a2 2 0 0 0 4 0h8a2 2 0 0 0 4 0h2V8a2 2 0 0 0-2-2zm0 10H6V8h12z"/></svg>
    </div>
    <div class="car-price">${car.price}/day</div>
    <div class="availability">${car.available ? "Available" : "Not Available"}</div>
    <button ${!car.available ? "disabled style='opacity:0.6;cursor:not-allowed;'" : ""}>Rent Now →</button>
  `;

  grid.appendChild(card);
});
