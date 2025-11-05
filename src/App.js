import React, { useState, useEffect } from "react";
import "./App.css";

function App() {
  const [weatherList, setWeatherList] = useState(() => {
    const saved = localStorage.getItem("weatherList");
    return saved ? JSON.parse(saved) : [];
  });

  const [formData, setFormData] = useState({
    city: "",
    country: "",
    temperature: "",
    feelsLike: "",
    condition: "",
  });

  useEffect(() => {
    localStorage.setItem("weatherList", JSON.stringify(weatherList));
  }, [weatherList]);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData({ ...formData, [name]: value });
  };

  const addWeather = (e) => {
    e.preventDefault();
    if (
      !formData.city ||
      !formData.country ||
      !formData.temperature ||
      !formData.condition
    ) {
      alert("Please fill all the fields!");
      return;
    }
    setWeatherList([...weatherList, { ...formData, id: Date.now() }]);
    setFormData({
      city: "",
      country: "",
      temperature: "",
      feelsLike: "",
      condition: "",
    });
  };

  const removeCard = (id) => {
    const updated = weatherList.filter((w) => w.id !== id);
    setWeatherList(updated);
  };

  const clearAll = () => {
    if (window.confirm("Are you sure you want to delete all cards?")) {
      setWeatherList([]);
    }
  };

  const getIcon = (condition) => {
    const lower = condition.toLowerCase();
    if (lower.includes("sun") || lower.includes("clear")) return "☀️";
    if (lower.includes("cloud")) return "☁️";
    if (lower.includes("rain")) return "🌧️";
    if (lower.includes("snow")) return "❄️";
    if (lower.includes("storm")) return "⛈️";
    return "🌈";
  };

  return (
    <div className="app">
      <h1>🌤 Weather Cards</h1>

      <form className="weather-form" onSubmit={addWeather}>
        <input
          type="text"
          name="city"
          placeholder="City"
          value={formData.city}
          onChange={handleChange}
        />
        <input
          type="text"
          name="country"
          placeholder="Country"
          value={formData.country}
          onChange={handleChange}
        />
        <input
          type="number"
          name="temperature"
          placeholder="Temperature (°C)"
          value={formData.temperature}
          onChange={handleChange}
        />
        <input
          type="number"
          name="feelsLike"
          placeholder="Feels Like (°C)"
          value={formData.feelsLike}
          onChange={handleChange}
        />
        <input
          type="text"
          name="condition"
          placeholder="Condition (Sunny, Cloudy...)"
          value={formData.condition}
          onChange={handleChange}
        />
        <button type="submit">Add Card</button>
        <button type="button" className="clear" onClick={clearAll}>
          Clear All
        </button>
      </form>

      {weatherList.length === 0 ? (
        <p className="empty-text">No weather cards yet. Add one above! 🌈</p>
      ) : (
        <div className="card-grid">
          {weatherList.map((w) => (
            <div key={w.id} className="weather-card">
              <span className="icon">{getIcon(w.condition)}</span>
              <h2>
                {w.city}, {w.country}
              </h2>
              <p>🌡 Temp: {w.temperature}°C</p>
              <p>🤗 Feels like: {w.feelsLike || "-"}°C</p>
              <p>📝 Condition: {w.condition}</p>
              <button className="remove-btn" onClick={() => removeCard(w.id)}>
                Remove
              </button>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}

export default App;
