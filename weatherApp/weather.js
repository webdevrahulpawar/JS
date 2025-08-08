
const apiKey = "fb7729f578dd636109fb6f25509f7d70"; 

// document.getElementById("searchBtn").addEventListener("click", () => {
//   const city = document.getElementById("cityInput").value.trim();
//   if (city) {
//     getWeather(city);
//   } else {
//     alert("Please enter a city name.");
//   }
// });

async function getWeather(city) {
  try {
    const url = `https://api.openweathermap.org/data/2.5/weather?q=${city}&appid=${apiKey}&units=metric`;
    const response = await fetch(url);
    if (!response.ok) throw new Error("City not found");
    
    const data = await response.json();
    displayWeather(data);
  } catch (error) {
    document.getElementById("weatherResult").innerHTML = `<p>${error.message}</p>`;
  }
}

function displayWeather(data) {
    console.log(data)
  const { name, main, weather,sys } = data;
  const weatherHTML = `
    <h2>${name}</h2>
    <h3>Country ${sys.country}</h3>
    <img class="weather-icon" src="https://openweathermap.org/img/wn/${weather[0].icon}@2x.png" alt="${weather[0].description}">
    <p>Temperature: ${main.temp}°C</p>
    <p>Weather: ${weather[0].description}</p>
    <p>Humidity: ${main.humidity}%</p>
  `;
  document.getElementById("weatherResult").innerHTML = weatherHTML;
}
