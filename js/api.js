const API_KEY = "c7b9ba8f124d1275167e05dbc4ecc096";

export async function getWeather(city) {
  const response = await fetch(
    `https://api.openweathermap.org/data/2.5/weather?q=${city}&units=metric&appid=${API_KEY}`,
  );
  const data = await response.json();
  return data;
}

export async function getForecast(city) {
  const response = await fetch(
    `https://api.openweathermap.org/data/2.5/forecast?q=${city}&units=metric&appid=${API_KEY}`,
  );
  const data = await response.json();
  const forecast = data.list.map((item) => ({
    date: item.dt_txt.split(" ")[0],
    time: item.dt_txt.split(" ")[1].slice(0, 5),
    temp: Math.round(item.main.temp),
    tempMin: Math.round(item.main.temp_min),
    tempMax: Math.round(item.main.temp_max),
    humidity: item.main.humidity,
    wind: item.wind.speed,
    description: item.weather[0].description,
    main: item.weather[0].main,
    icon: item.weather[0].icon,
  }));

  return forecast;
}
