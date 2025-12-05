import React, { useEffect, useState } from "react";

const WeatherCard = () => {
    const [weather, setWeather] = useState(null);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState(null);

    // Example: Surat (you can change lat/lon)
    const latitude = 21.1702;
    const longitude = 72.8311;

    useEffect(() => {
        const fetchWeather = async () => {
            try {
                const res = await fetch(
                    `https://api.open-meteo.com/v1/forecast?latitude=${latitude}&longitude=${longitude}&current_weather=true`
                );

                if (!res.ok) throw new Error("Failed to fetch weather");

                const data = await res.json();
                setWeather(data.current_weather);
            } catch (err) {
                setError(err.message);
            } finally {
                setLoading(false);
            }
        };

        fetchWeather();
    }, []);

    return (
        <div
            style={{
                width: "250px",
                margin: "20px auto",
                padding: "20px",
                borderRadius: "12px",
                boxShadow: "0 0 10px rgba(0,0,0,0.2)",
                textAlign: "center",
                fontFamily: "sans-serif",
            }}
        >
            <h3>Weather Info</h3>

            {/* Loading State */}
            {loading && <p>Loading...</p>}

            {/* Error State */}
            {error && <p style={{ color: "red" }}>{error}</p>}

            {/* Success State */}
            {weather && (
                <>
                    <p style={{ fontSize: "40px", margin: 0 }}>
                        {weather.temperature}°C
                    </p>
                    <p style={{ marginTop: "5px" }}>
                        Wind: {weather.windspeed} km/h
                    </p>
                    <p>Time: {weather.time}</p>
                </>
            )}
        </div>
    );
};

export default WeatherCard;
