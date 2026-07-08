import { getWeather } from "./api.js";
import { getForecast } from "./api.js";

const cityInput = document.getElementById("cityInput");
const searchBtn = document.getElementById("searchBtn");

// Current Weather
const mainTemperature = document.getElementById("main-temperature");
const citySection = document.getElementById("city-section");
const dateSection = document.getElementById("date-section");
const timeSection = document.getElementById("time-section");
const windSpeed = document.getElementById("wind-speed");
const humiditySection = document.getElementById("humidity");

// Weather time, icon  and temp
// Icon
const hourIcon_1 = document.getElementById("hourIcon-1");
const hourIcon_2 = document.getElementById("hourIcon-2");
const hourIcon_3 = document.getElementById("hourIcon-3");
const hourIcon_4 = document.getElementById("hourIcon-4");
const hourIcon_5 = document.getElementById("hourIcon-5");
const hourIcon_6 = document.getElementById("hourIcon-6");
const hourIcon_7 = document.getElementById("hourIcon-7");
const hourIcon_8 = document.getElementById("hourIcon-8");

// Time
const time_1 = document.getElementsByClassName("time-1");
const time_2 = document.getElementsByClassName("time-2");
const time_3 = document.getElementsByClassName("time-3");
const time_4 = document.getElementsByClassName("time-4");
const time_5 = document.getElementsByClassName("time-5");

// Temperature

const temp_1 = document.getElementById("temp-1");
const temp_2 = document.getElementById("temp-2");
const temp_3 = document.getElementById("temp-3");
const temp_4 = document.getElementById("temp-4");
const temp_5 = document.getElementById("temp-5");

// Forecast Weather DaySections
const nextDay_1 = document.getElementById("nextDay-1");
const nextDay_2 = document.getElementById("nextDay-2");
const nextDay_3 = document.getElementById("nextDay-3");
const nextDay_4 = document.getElementById("nextDay-4");
const nextDay_5 = document.getElementById("nextDay-5");

const hourlyContainer = document.getElementById("hourlyContainer");
const hourItems = document.querySelectorAll(".hour-item");
const STORAGE_KEY = "weatherAppState";

// Forecast Weather temperature info
// Minimal temperature
const minTemperature_1 = document.getElementById("minTemperature-1");
const minTemperature_2 = document.getElementById("minTemperature-2");
const minTemperature_3 = document.getElementById("minTemperature-3");
const minTemperature_4 = document.getElementById("minTemperature-4");
const minTemperature_5 = document.getElementById("minTemperature-5");

// Maximal Temperature
const maxTemperature_1 = document.getElementById("maxTemperature-1");
const maxTemperature_2 = document.getElementById("maxTemperature-2");
const maxTemperature_3 = document.getElementById("maxTemperature-3");
const maxTemperature_4 = document.getElementById("maxTemperature-4");
const maxTemperature_5 = document.getElementById("maxTemperature-5");

// Next day Temperature Icon
const tempIcon_1 = document.getElementById("tempIcon-1");
const tempIcon_2 = document.getElementById("tempIcon-2");
const tempIcon_3 = document.getElementById("tempIcon-3");
const tempIcon_4 = document.getElementById("tempIcon-4");
const tempIcon_5 = document.getElementById("tempIcon-5");

function saveWeatherState(city, weatherData, forecastData) {
  const state = {
    city,
    weatherData,
    forecastData,
  };

  localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
}

function getSavedWeatherState() {
  const savedState = localStorage.getItem(STORAGE_KEY);

  if (!savedState) return null;

  try {
    return JSON.parse(savedState);
  } catch {
    return null;
  }
}

function renderWeatherData(weatherData, forecastData, city) {
  console.log(weatherData);
  console.log(forecastData);
  const date = new Date(weatherData.dt * 1000);
  console.log(date);

  const weekDays = [
    "Yakshanba",
    "Dushanba",
    "Seshanba",
    "Chorshanba",
    "Payshanba",
    "Juma",
    "Shanba",
  ];

  const monthName = [
    "Yanvar",
    "Fevral",
    "Mart",
    "Aprel",
    "May",
    "Iyun",
    "Iyul",
    "Avgust",
    "Sentabr",
    "Oktabr",
    "Noyabr",
    "Dekabr",
  ];

  // Weather Icons
  const weatherIcons = {
    "01d": "sun",
    "01n": "moon",

    "02d": "cloud-sun",
    "02n": "cloud-moon",

    "03d": "cloud",
    "03n": "cloud",

    "04d": "cloud",
    "04n": "cloud",

    "09d": "cloud-drizzle",
    "09n": "cloud-drizzle",

    "10d": "cloud-rain",
    "10n": "cloud-rain",

    "11d": "cloud-lightning",
    "11n": "cloud-lightning",

    "13d": "snowflake",
    "13n": "snowflake",

    "50d": "cloud-fog",
    "50n": "cloud-fog",
  };

  // Current Weather
  const year = date.getFullYear();
  const month = String(date.getMonth() + 1).padStart(2, "0");
  const day = String(date.getDate()).padStart(2, "0");
  mainTemperature.innerHTML = `${Math.round(weatherData.main.temp)}°C`;
  citySection.innerHTML = weatherData.name;
  dateSection.innerHTML = `${year}-${month}-${day}.`;
  timeSection.innerHTML = `${weekDays[date.getDay()]}.`;
  windSpeed.innerHTML = `Shamol tezligi ${weatherData.wind.speed}m/s.`;
  humiditySection.innerHTML = ` Namlik ${weatherData.main.humidity}%.`;

  const today = `${year}-${String(month).padStart(2, "0")}-${String(day).padStart(2, "0")}`;
  date.setDate(date.getDate() + 1);
  const nextDay = `${date.getFullYear()}-${String(date.getMonth() + 1).padStart(2, "0")}-${String(date.getDate()).padStart(2, "0")}`;
  console.log(nextDay);

  // Weather forecast for 5 times
  const now = new Date();
  const nextHours = forecastData
    .filter((item) => {
      const itemTime = new Date(`${item.date}T${item.time}:00`);
      return itemTime > now;
    })
    .slice(0, 8);

  console.log(nextHours, "Salom");

  nextHours.forEach((item, index) => {
    const card = hourItems[index];
    if (!card) return;

    card.querySelector("p").textContent = item.time;
    card.querySelector("h4").textContent = `${item.temp}°C`;

    if (index === 0) {
      card.classList.add("active");
    } else {
      card.classList.remove("active");
    }
  });

  hourIcon_1.setAttribute(
    "data-lucide",
    weatherIcons[nextHours[0]?.icon] || "cloud",
  );

  hourIcon_2.setAttribute(
    "data-lucide",
    weatherIcons[nextHours[1]?.icon] || "cloud",
  );

  hourIcon_3.setAttribute(
    "data-lucide",
    weatherIcons[nextHours[2]?.icon] || "cloud",
  );

  hourIcon_4.setAttribute(
    "data-lucide",
    weatherIcons[nextHours[3]?.icon] || "cloud",
  );

  hourIcon_5.setAttribute(
    "data-lucide",
    weatherIcons[nextHours[4]?.icon] || "cloud",
  );
  hourIcon_6.setAttribute(
    "data-lucide",
    weatherIcons[nextHours[5]?.icon] || "cloud",
  );
  hourIcon_7.setAttribute(
    "data-lucide",
    weatherIcons[nextHours[6]?.icon] || "cloud",
  );
  hourIcon_8.setAttribute(
    "data-lucide",
    weatherIcons[nextHours[7]?.icon] || "cloud",
  );

  let maxTemp = -Infinity;
  let minTemp = Infinity;

  forecastData.forEach((item) => {
    if (item.date === nextDay) {
      if (item.temp > maxTemp) {
        maxTemp = item.temp;
      }

      if (item.temp < minTemp) {
        minTemp = item.temp;
      }
    }
  });

  console.log("Max:", maxTemp);
  console.log("Min:", minTemp);

  const days = [];

  forecastData.forEach((item) => {
    if (item.date === today) return;
    const day = days.find((d) => d.date === item.date);

    if (!day) {
      days.push({
        date: item.date,
        monthName: monthName[new Date(item.date).getMonth()],
        day: new Date(item.date).getDate(),
        time: "12:00",
        icon: item.icon,
        min: item.temp,
        max: item.temp,
      });
    } else {
      if (item.temp > day.max) {
        day.max = item.temp;
      }
      if (item.temp < day.min) {
        day.min = item.temp;
      }
      if (item.time === "12:00") {
        day.icon = item.icon;
      }
    }
  });

  nextDay_1.innerHTML = days[0].monthName + " " + days[0].day;
  nextDay_2.innerHTML = days[1].monthName + " " + days[1].day;
  nextDay_3.innerHTML = days[2].monthName + " " + days[2].day;
  nextDay_4.innerHTML = days[3].monthName + " " + days[3].day;
  nextDay_5.innerHTML = days[4].monthName + " " + days[4].day;

  minTemperature_1.innerHTML = days[0].min + "°C";
  minTemperature_2.innerHTML = days[1].min + "°C";
  minTemperature_3.innerHTML = days[2].min + "°C";
  minTemperature_4.innerHTML = days[3].min + "°C";
  minTemperature_5.innerHTML = days[4].min + "°C";

  maxTemperature_1.innerHTML = days[0].max + "°C";
  maxTemperature_2.innerHTML = days[1].max + "°C";
  maxTemperature_3.innerHTML = days[2].max + "°C";
  maxTemperature_4.innerHTML = days[3].max + "°C";
  maxTemperature_5.innerHTML = days[4].max + "°C";

  tempIcon_1.setAttribute("data-lucide", weatherIcons[days[0].icon] || "cloud");
  tempIcon_2.setAttribute("data-lucide", weatherIcons[days[1].icon] || "cloud");
  tempIcon_3.setAttribute("data-lucide", weatherIcons[days[2].icon] || "cloud");
  tempIcon_4.setAttribute("data-lucide", weatherIcons[days[3].icon] || "cloud");
  tempIcon_5.setAttribute("data-lucide", weatherIcons[days[4].icon] || "cloud");

  console.log(weatherIcons[days[0].icon]);
  console.log(weatherIcons[days[1].icon]);
  console.log(weatherIcons[days[2].icon]);
  lucide.createIcons();
}

async function renderWeather(city) {
  const trimmedCity = city.trim();
  if (!trimmedCity) return;

  try {
    const weatherData = await getWeather(trimmedCity);
    const forecastData = await getForecast(trimmedCity);

    if (weatherData.cod && weatherData.cod !== 200) {
      const savedState = getSavedWeatherState();
      if (savedState) {
        cityInput.value = savedState.city;
        renderWeatherData(
          savedState.weatherData,
          savedState.forecastData,
          savedState.city,
        );
      } else {
        alert(weatherData.message || "Shahar topilmadi");
      }
      return;
    }

    saveWeatherState(trimmedCity, weatherData, forecastData);
    cityInput.value = trimmedCity;
    renderWeatherData(weatherData, forecastData, trimmedCity);
  } catch (error) {
    console.error(error);
    const savedState = getSavedWeatherState();

    if (savedState) {
      cityInput.value = savedState.city;
      renderWeatherData(
        savedState.weatherData,
        savedState.forecastData,
        savedState.city,
      );
    }
  }
}

searchBtn.addEventListener("click", async () => {
  const city = cityInput.value.trim();
  await renderWeather(city);
});

const savedState = getSavedWeatherState();
if (savedState) {
  cityInput.value = savedState.city;
  renderWeatherData(
    savedState.weatherData,
    savedState.forecastData,
    savedState.city,
  );
}

const header = document.querySelector(".header");

window.addEventListener("scroll", () => {
  if (window.scrollY > 10) {
    header.classList.add("scrolled");
  } else {
    header.classList.remove("scrolled");
  }
});
