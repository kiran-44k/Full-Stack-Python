import React, { useEffect, useState } from 'react';

const MahabubabadInfo = () => {
  const [cityData, setCityData] = useState({
    name: "Mahabubabad",
    state: "Telangana",
    country: "India",
    latitude: "17.5986",
    longitude: "80.0055",
    pinCode: "506101",
    stdCode: "08719",
    phone: "9849903608",
    email: "mc-mahabd@yahoo.com",
    website: "https://mahabubabad.telangana.gov.in/",
  });
  const [weatherData, setWeatherData] = useState(null);
  const [loadingWeather, setLoadingWeather] = useState(true);

  const WEATHER_API_KEY = "YOUR_API_KEY"; // <-- Replace with your OpenWeatherMap API key

  useEffect(() => {
    const fetchWeatherData = async () => {
      try {
        const res = await fetch(
          `https://api.openweathermap.org/data/2.5/weather?lat=${cityData.latitude}&lon=${cityData.longitude}&units=metric&appid=${WEATHER_API_KEY}`
        );
        const data = await res.json();
        console.log("Weather API response:", data);
        setWeatherData(data);
      } catch (error) {
        console.error("Error fetching weather:", error);
      } finally {
        setLoadingWeather(false);
      }
    };

    fetchWeatherData();
  }, [cityData.latitude, cityData.longitude, WEATHER_API_KEY]);

  return (
    <div style={{ maxWidth: 600, margin: "20px auto", fontFamily: "Arial" }}>
      <h1>{cityData.name}, {cityData.state}</h1>
      <ul style={{ listStyleType: "none", padding: 0 }}>
        <li><strong>Country:</strong> {cityData.country}</li>
        <li><strong>Latitude:</strong> {cityData.latitude}</li>
        <li><strong>Longitude:</strong> {cityData.longitude}</li>
        <li><strong>PIN Code:</strong> {cityData.pinCode}</li>
        <li><strong>STD Code:</strong> {cityData.stdCode}</li>
        <li><strong>Phone:</strong> {cityData.phone}</li>
        <li><strong>Email:</strong> <a href={`mailto:${cityData.email}`}>{cityData.email}</a></li>
        <li>
          <strong>Website:</strong>{" "}
          <a href={cityData.website} target="_blank" rel="noopener noreferrer">
            {cityData.website}
          </a>
        </li>
      </ul>

      <hr />

      <h2>🌦️ Current Weather</h2>
      {loadingWeather ? (
        <p>Loading weather data...</p>
      ) : weatherData && weatherData.cod === 200 ? (
        <ul style={{ listStyleType: "none", padding: 0 }}>
          <li><strong>Temperature:</strong> {weatherData.main.temp} °C</li>
          <li><strong>Condition:</strong> {weatherData.weather[0].description}</li>
          <li><strong>Humidity:</strong> {weatherData.main.humidity}%</li>
          <li><strong>Wind Speed:</strong> {weatherData.wind.speed} m/s</li>
        </ul>
      ) : (
        <p>Weather info not available.</p>
      )}
    </div>
  );
};

export default MahabubabadInfo;
