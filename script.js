const city = document.querySelector(".city");
const searchBtn = document.querySelector("button");
const date = document.querySelector(".date");
const temp = document.querySelector(".temperature");
const windSpeed = document.querySelector("#speed");
const condition = document.querySelector(".condition");
const humidity = document.querySelector("#humidity");
const weatherMessage = document.querySelector(".weather-message");

let API_KEY = "c9fffa0e08284196b3d3ad56eec40fd5";
const days = [
  "Sunday",
  "Monday",
  "Tuesday",
  "Wednesday",
  "Thursday",
  "Friday",
  "Saturday",
];

async function get_weather(
  lon,
  lat,
  state,
  country,
  year,
  dayOfMonth,
  month,
  dayName,
) {
  const response = await fetch(
    `https://api.openweathermap.org/data/2.5/weather?lat=${lat}&lon=${lon}&units=metric&appid=${API_KEY}`,
  );
  const weatherInfo = await response.json();
  if (!response.ok || !weatherInfo.main || !weatherInfo.weather) {
    throw new Error("Weather data not found");
  }
  if (state != undefined) {
    city.textContent = `${weatherInfo.name}, ${state}, ${country}`;
  } else {
    city.textContent = `${weatherInfo.name}, ${country}`;
  }
  date.textContent = `${dayName}, ${dayOfMonth}-${month}-${year}`;
  temp.textContent = weatherInfo.main.temp;
  windSpeed.textContent = (weatherInfo.wind.speed * 3.6).toFixed(2) + " km/h";
  humidity.textContent = weatherInfo.main.humidity + "%";

  const description = weatherInfo.weather[0].description;
  const description1 = description
    .toLowerCase()
    .split(" ")
    .map((word) => word.charAt(0).toUpperCase() + word.slice(1))
    .join(" ");
  condition.textContent = description1;
}

async function get_coordinates(city) {
  temp.textContent = "Getting Weather...";
  try {
    const response = await fetch(
      `https://api.openweathermap.org/geo/1.0/direct?q=${city}&limit=5&appid=${API_KEY}`,
    );
    const coordinates = await response.json();

    if (!response.ok || !coordinates || coordinates.length === 0) {
      throw new Error("City not found");
    }

    let selectedCity = coordinates[0];

    if (coordinates.length > 1) {
      const indianCity = coordinates.find((loc) => loc.country === "IN");
      if (indianCity) {
        selectedCity = indianCity;
      }
    }

    const lon = selectedCity.lon;
    const lat = selectedCity.lat;
    const state = selectedCity.state;
    const country = selectedCity.country;

    const currentDate = new Date();
    const year = currentDate.getFullYear();
    const month = currentDate.getMonth() + 1;
    const dayOfMonth = currentDate.getDate();
    const dayName = days[currentDate.getDay()];

    get_weather(lon, lat, state, country, year, dayOfMonth, month, dayName);
  } catch (error) {
    temp.textContent = "Weather Fetch Failed.";
    alert("Try after Some time.");
  }
}

searchBtn.addEventListener("click", async () => {
  const cityInput = document.querySelector("input").value.trim();
  if (cityInput != "") {
    const city = cityInput
      .toLowerCase()
      .split(" ")
      .map((word) => word.charAt(0).toUpperCase() + word.slice(1))
      .join(" ");
    get_coordinates(city);
  } else {
    alert("Enter valid City Name!");
  }
});