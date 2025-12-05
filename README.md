# React Weather Card Component

This project demonstrates a clean and responsive **Weather Information Card**
built using\
**React Hooks, API fetching, conditional rendering, and inline styling**.

## 🚀 Features

- Live weather data using Open-Meteo API\
- Loading state\
- Error handling\
- Displays temperature, windspeed, and time\
- Clean card UI with shadow & rounded corners\
- Fully responsive & reusable

------------------------------------------------------------------------

## 📸 Weather Card Preview

### Weather Data Loaded
![Weather Loaded](./screenshort/Task-9.jpg)

------------------------------------------------------------------------

## 📁 File Structure

/src
└── components
└── WeatherCard.jsx

markdown
Copy code

------------------------------------------------------------------------

## 📦 Installation

```bash
npm install
▶ Usage
Import the component into your React project:

jsx
Copy code
import WeatherCard from "./components/WeatherCard";

function App() {
  return (
    <div>
      <WeatherCard />
    </div>
  );
}

export default App;

------------------------------------------------------------------------

🧠 How It Works
1️⃣ State Management
The component manages three states:

jsx
Copy code
const [weather, setWeather] = useState(null);
const [loading, setLoading] = useState(true);
const [error, setError] = useState(null);
2️⃣ Fetching Weather Data
Uses Open-Meteo API using latitude & longitude:

jsx
Copy code
const res = await fetch(
  `https://api.open-meteo.com/v1/forecast?latitude=${latitude}&longitude=${longitude}&current_weather=true`
);
Extracts current_weather:

jsx
Copy code
setWeather(data.current_weather);
3️⃣ Loading & Error Handling
Loading UI:

jsx
Copy code
{loading && <p>Loading...</p>}
Error UI:

jsx
Copy code
{error && <p style={{ color: "red" }}>{error}</p>}
4️⃣ Displaying Weather Data
jsx
Copy code
<p style={{ fontSize: "40px" }}>{weather.temperature}°C</p>
<p>Wind: {weather.windspeed} km/h</p>
<p>Time: {weather.time}</p>
5️⃣ Card Styling
Inline card design:

jsx
Copy code
{
  width: "250px",
  padding: "20px",
  borderRadius: "12px",
  boxShadow: "0 0 10px rgba(0,0,0,0.2)",
  textAlign: "center"
}

------------------------------------------------------------------------

📚 Description
This component is perfect for dashboards, weather widgets, mobile UI demos, travel apps, and more.
It is lightweight, clean, and easy to integrate with any API or design system.

------------------------------------------------------------------------

📝 License
Free to use in any personal or commercial project.

------------------------------------------------------------------------

💡 Author
Developed by Rushil Modi.