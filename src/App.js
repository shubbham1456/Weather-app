import React, { useState } from "react";

function App() {
  const [city, setCity] = useState("");
  const [weather, setWeather] = useState(null);
  const [error, setError] = useState("");

  const API_KEY = "29129bd98856987c678b3e4a83ecbc2e"; // 👉 apni API key daalna

  const getWeather = async () => {
    if (city === "") {
      setError("Please enter a city name");
      return;
    }

    try {
      const res = await fetch(
        `https://api.openweathermap.org/data/2.5/weather?q=${city}&appid=${API_KEY}&units=metric`
      );

      const data = await res.json();

      if (data.cod === "404") {
        setError("City not found");
        setWeather(null);
      } else {
        setWeather(data);
        setError("");
      }
    } catch (err) {
      setError("Something went wrong");
    }
  };

  return (
    <div style={{ textAlign: "center", marginTop: "50px" }}>
      <h1>🌦️ Weather App</h1>

      <input
        type="text"
        placeholder="Enter city name"
        value={city}
        onChange={(e) => setCity(e.target.value)}
        style={{ padding: "10px", width: "200px" }}
      />

      <br /><br />

      <button onClick={getWeather} style={{ padding: "10px 20px" }}>
        Search
      </button>

      <p style={{ color: "red" }}>{error}</p>

      {weather && (
        <div>
          <h2>{weather.name}</h2>
           <img 
      src={`https://openweathermap.org/img/wn/${weather.weather[0].icon}@2x.png`} 
      alt="weather icon"/>
          <p>🌡️ Temp: {weather.main.temp} °C</p>
          <p>☁️ Weather: {weather.weather[0].main}</p>
          <p>💧 Humidity: {weather.main.humidity}%</p>
        </div>
      )}
    </div>
  );
}

export default App;