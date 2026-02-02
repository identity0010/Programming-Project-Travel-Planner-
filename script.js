// Made by Serhii Stepanov

document.addEventListener("DOMContentLoaded", () => {
  const authButtons = document.getElementById("autbuttons");
  const logoutBtn = document.getElementById("logoutBtn");

  const isLoggedIn = localStorage.getItem("loggedIn") === "true";

  if (isLoggedIn) {
    authButtons.style.display = "none";
    logoutBtn.classList.remove("hidden");
  } else {
    authButtons.style.display = "flex";
    logoutBtn.classList.add("hidden");
  }

  //loggin out
logoutBtn.addEventListener("click", function () {
  localStorage.removeItem("loggedIn");
  localStorage.removeItem("currentUser");

  authButtons.style.display = "flex";
  logoutBtn.style.display = "none";

  //clearin admin
  localStorage.removeItem("isAdmin");

  const adminBtn = document.getElementById("adminBtn");
  if (adminBtn) {
    adminBtn.style.display = "none";
  }

});

});

//button for admin only
const adminBtn = document.getElementById("adminBtn");

if (adminBtn) {
  const isAdmin = localStorage.getItem("isAdmin");

  if (isAdmin === "true") {
    adminBtn.style.display = "inline-block";
  } else {
    adminBtn.style.display = "none";
  }
}

//admin action
adminBtn?.addEventListener("click", () => {
  alert("Admin panel for showcase");
});


//MADE BY GODSTIME UGHE

//Weather configuration
const OPENWEATHER_API_KEY = "2c33c871f3dd69dc19f89c8b570d0a12";

//UI Elements
const tripForm = document.getElementById("tripForm");
const tripList = document.getElementById("tripList");
const weatherDiv = document.getElementById("weather");
const btnDemo = document.getElementById("btn-demo");
const btnClear = document.getElementById("btn-clear");

let trips = JSON.parse(localStorage.getItem("trips")) || [];

//helpers
function saveTrips() {
  localStorage.setItem("trips", JSON.stringify(trips));
}

function formatDate(d) {
  if (!d) return "";
  const dt = new Date(d);
  return dt.toLocaleDateString();
}

//rendering
function renderTrips() {
  tripList.innerHTML = "";
  if (trips.length === 0) {
    tripList.innerHTML = `<div class="rounded-lg p-6 bg-white border border-slate-100 shadow text-slate-500">No trips yet. Add one in the planner above.</div>`;
    return;
  }

  trips.forEach((t, i) => {
    const card = document.createElement("div");
    card.className = "p-4 bg-white rounded-xl shadow border border-slate-100 flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3";

    const left = document.createElement("div");
    left.innerHTML = `<div class="text-lg font-semibold text-slate-800">${t.destination}</div>
                      <div class="text-sm text-slate-500">${formatDate(t.startDate)} → ${formatDate(t.endDate)}</div>
                      <div class="text-sm text-slate-600 mt-2">Budget: $${t.budget}</div>`;

    const right = document.createElement("div");
    right.className = "flex gap-2 items-center";

    const btnWeather = document.createElement("button");
    btnWeather.className = "px-3 py-1 rounded-md border border-rose-100 text-rose-600 text-sm";
    btnWeather.innerText = "Weather";
    btnWeather.onclick = () => getWeather(t.destination);

    const btnDelete = document.createElement("button");
    btnDelete.className = "px-3 py-1 rounded-md bg-slate-100 text-slate-700 text-sm";
    btnDelete.innerText = "Delete";
    btnDelete.onclick = () => {
      if (confirm(`Delete trip to ${t.destination}?`)) {
        trips.splice(i, 1);
        saveTrips();
        renderTrips();
      }
    };

    right.appendChild(btnWeather);
    right.appendChild(btnDelete);

    card.appendChild(left);
    card.appendChild(right);
    tripList.appendChild(card);
  });
}

//weather system
async function getWeather(city) {
  if (!OPENWEATHER_API_KEY || OPENWEATHER_API_KEY === "no key inserted.") {
    weatherDiv.innerHTML = `<div class="text-sm text-rose-600">Add your OpenWeatherMap API key to script.js to view live weather.</div>`;
    return;
  }

  weatherDiv.innerHTML = `<div class="text-sm text-slate-500">Loading weather for ${city}...</div>`;
  try {
    const url = `https://api.openweathermap.org/data/2.5/weather?q=${encodeURIComponent(city)}&units=metric&appid=${OPENWEATHER_API_KEY}`;
    const res = await fetch(url);
    const data = await res.json();
    if (data.cod !== 200) {
      weatherDiv.innerHTML = `<div class="text-sm text-rose-600">City not found.</div>`;
      return;
    }

    const html = `
      <div class="flex items-center gap-4">
        <div>
          <div class="text-2xl font-semibold">${Math.round(data.main.temp)}°C</div>
          <div class="text-sm text-slate-500">${data.weather[0].description}</div>
        </div>
        <div class="ml-auto text-right">
          <div class="text-sm font-medium">${data.name}</div>
          <div class="text-xs text-slate-400">Humidity ${data.main.humidity}%</div>
        </div>
      </div>
    `;
    weatherDiv.innerHTML = html;
  } catch (err) {
    console.error(err);
    weatherDiv.innerHTML = `<div class="text-sm text-rose-600">Error fetching weather.</div>`;
  }
}

//handlin the form
tripForm.addEventListener("submit", (e) => {
  e.preventDefault();
  const destination = document.getElementById("destination").value.trim();
  const startDate = document.getElementById("startDate").value;
  const endDate = document.getElementById("endDate").value;
  const budget = document.getElementById("budget").value;

  if (!destination) return alert("Please enter a destination");

  const newTrip = { destination, startDate, endDate, budget };
  trips.unshift(newTrip); // add to top
  saveTrips();
  renderTrips();
  tripForm.reset();

// for automatic weather showcase 
  getWeather(destination);
});

//the clear button for clearin form inputs
btnClear.addEventListener("click", () => tripForm.reset());

//demo button for loadin example trips
btnDemo.addEventListener("click", () => {
  trips = [
    { destination: "Istanbul", startDate: "2025-06-01", endDate: "2025-06-07", budget: 600 },
    { destination: "Paris", startDate: "2025-07-10", endDate: "2025-07-15", budget: 900 }
  ];
  saveTrips();
  renderTrips();
});

renderTrips();
