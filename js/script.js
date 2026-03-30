// =========================
// ACCORDION FOR TIPS PAGE
// =========================
const accordions = document.querySelectorAll(".accordion");

accordions.forEach((button) => {
  button.addEventListener("click", function () {
    this.classList.toggle("active");
    const panel = this.nextElementSibling;

    if (panel.style.display === "block") {
      panel.style.display = "none";
    } else {
      panel.style.display = "block";
    }
  });
});

// =========================
// BOOKING FORM VALIDATION
// =========================
const bookingForm = document.getElementById("bookingForm");

if (bookingForm) {
  bookingForm.addEventListener("submit", function (e) {
    e.preventDefault();

    const fullname = document.getElementById("fullname").value.trim();
    const email = document.getElementById("email").value.trim();
    const date = document.getElementById("date").value.trim();
    const type = document.getElementById("type").value.trim();
    const message = document.getElementById("message").value.trim();
    const output = document.getElementById("formOutput");

    if (!fullname || !email || !date || !type || !message) {
      output.textContent = "Please complete all fields before submitting.";
      output.style.color = "red";
      return;
    }

    output.textContent = "Thank you. Your booking request has been submitted.";
    output.style.color = "green";
    bookingForm.reset();
  });
}

// =========================
// WEATHER API
// =========================
const weatherBtn = document.getElementById("weatherBtn");

if (weatherBtn) {
  weatherBtn.addEventListener("click", getWeather);
}

function getWeather() {
  const city = document.getElementById("cityInput").value.trim().toLowerCase();
  const weatherResult = document.getElementById("weatherResult");

  if (!city) {
    weatherResult.innerHTML = "<p>Please enter a city.</p>";
    return;
  }

  let lat, lon;

  if (city === "dublin") {
    lat = 53.35;
    lon = -6.26;
  } else if (city === "galway") {
    lat = 53.27;
    lon = -9.05;
  } else if (city === "cork") {
    lat = 51.90;
    lon = -8.47;
  } else {
    weatherResult.innerHTML = "<p>Try Dublin, Galway or Cork.</p>";
    return;
  }

  const url = `https://api.open-meteo.com/v1/forecast?latitude=${lat}&longitude=${lon}&current_weather=true`;

  fetch(url)
    .then((response) => response.json())
    .then((data) => {
      const weather = data.current_weather;

      let description = "";
      let icon = "";

      if (weather.weathercode === 0) {
        description = "Clear sky";
        icon = "☀️";
      } else if (weather.weathercode < 3) {
        description = "Partly cloudy";
        icon = "⛅";
      } else if (weather.weathercode < 50) {
        description = "Cloudy";
        icon = "☁️";
      } else if (weather.weathercode < 70) {
        description = "Rain";
        icon = "🌧";
      } else {
        description = "Storm / Snow";
        icon = "⛈️";
      }

      let fishingAdvice = "";

      if (weather.windspeed < 15) {
        fishingAdvice = "Great conditions for fishing 🎣";
      } else if (weather.windspeed < 30) {
        fishingAdvice = "Decent conditions, but slightly windy.";
      } else {
        fishingAdvice = "Not ideal fishing conditions because it is too windy.";
      }

      weatherResult.innerHTML = `
        <h3>${city.charAt(0).toUpperCase() + city.slice(1)} ${icon}</h3>
        <p><strong>Temperature:</strong> ${weather.temperature} °C</p>
        <p><strong>Condition:</strong> ${description}</p>
        <p><strong>Wind Speed:</strong> ${weather.windspeed} km/h</p>
        <p><strong>Fishing Advice:</strong> ${fishingAdvice}</p>
      `;
    })
    .catch(() => {
      weatherResult.innerHTML = "<p>Error fetching weather data.</p>";
    });
}