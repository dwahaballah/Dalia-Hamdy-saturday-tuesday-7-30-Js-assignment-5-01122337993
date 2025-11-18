let apiKey = "f93d93147db14598842154230251811";

document.addEventListener("DOMContentLoaded", () => {
  const searchInput = document.getElementById("searchInput");
  const searchBtn = document.getElementById("searchBtn");

  // Load default city Cairo
  getWeather("Cairo");

  // Trigger search on Enter
  searchInput.addEventListener("keyup", function (e) {
    if (e.key === "Enter" && searchInput.value.trim().length > 2) {
      getWeather(searchInput.value.trim());
    }
  });

  // Trigger search on button click
  searchBtn.addEventListener("click", () => {
    if (searchInput.value.trim().length > 2) {
      getWeather(searchInput.value.trim());
    }
  });
});

// Fetch Weather from API
async function getWeather(city) {
  try {
    let url = `https://api.weatherapi.com/v1/forecast.json?key=${apiKey}&q=${city}&days=3`;
    let res = await fetch(url);

    if (!res.ok) throw new Error("City not found");

    let data = await res.json();
    displayWeather(data);
  } catch (err) {
    showError(err.message);
  }
}

// Display Weather Cards
function displayWeather(data) {
  const today = data.forecast.forecastday[0];
  const tomorrow = data.forecast.forecastday[1];
  const after = data.forecast.forecastday[2];

  document.getElementById("today").innerHTML = `
    <h4 class="fw-bold">${getDay(today.date)}</h4>
    <i class="fas fa-cloud-sun fa-2x text-warning my-2"></i>
    <h2 class="mt-2">${data.location.name}</h2>
    <h1 class="display-4 fw-bold">${today.day.avgtemp_c}°C</h1>
    <img src="https:${today.day.condition.icon}" alt="${
    today.day.condition.text
  }">
    <p class="text-primary mt-2 fw-semibold">${today.day.condition.text}</p>
  `;

  document.getElementById("tomorrow").innerHTML = `
    <h4 class="fw-bold">${getDay(tomorrow.date)}</h4>
    <i class="fas fa-cloud-sun fa-2x text-warning my-2"></i>
    <img src="https:${tomorrow.day.condition.icon}" alt="${
    tomorrow.day.condition.text
  }">
    <h1 class="display-5 fw-bold mt-3">${tomorrow.day.avgtemp_c}°C</h1>
    <p class="text-primary fw-semibold">${tomorrow.day.condition.text}</p>
  `;

  document.getElementById("after").innerHTML = `
    <h4 class="fw-bold">${getDay(after.date)}</h4>
    <i class="fas fa-cloud-sun fa-2x text-warning my-2"></i>
    <img src="https:${after.day.condition.icon}" alt="${
    after.day.condition.text
  }">
    <h1 class="display-5 fw-bold mt-3">${after.day.avgtemp_c}°C</h1>
    <p class="text-primary fw-semibold">${after.day.condition.text}</p>
  `;
}

// Convert date → weekday
function getDay(date) {
  const d = new Date(date);
  return d.toLocaleDateString("en-US", { weekday: "long" });
}

// Show error on cards
function showError(msg) {
  const cards = ["today", "tomorrow", "after"];
  cards.forEach((id) => {
    document.getElementById(
      id
    ).innerHTML = `<p class="text-danger mt-5 fw-bold">${msg}</p>`;
  });
}
