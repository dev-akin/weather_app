    const cityEl = document.getElementById("city");
    const iconEl = document.getElementById("icon");
    const tempEl = document.getElementById("temp");
    const windEl = document.getElementById("windspeed");
    const statusEl = document.getElementById("status");

    function getLocation() {
      if (navigator.geolocation) {
        navigator.geolocation.getCurrentPosition(success, error);
      } else {
        cityEl.textContent = "Geolocation not supported";
      }
    }

    function success(position) {
      const lat = position.coords.latitude;
      const lon = position.coords.longitude;

      // Fetch weather data from Open-Meteo
      fetch(`https://api.open-meteo.com/v1/forecast?latitude=${lat}&longitude=${lon}&current_weather=true`)
        .then(res => res.json())
        .then(data => {
          const weather = data.current_weather;

          // Map weather codes to emoji/icons
          const weatherCodeMap = {
            0: "☀️", 1: "🌤️", 2: "⛅", 3: "☁️",
            45: "🌫️", 48: "🌫️",
            51: "🌦️", 53: "🌦️", 55: "🌧️",
            61: "🌧️", 63: "🌧️", 65: "🌧️",
            71: "❄️", 73: "❄️", 75: "❄️",
            80: "🌦️", 81: "🌧️", 82: "🌧️",
            95: "⛈️", 96: "⛈️", 99: "⛈️"
          };

          iconEl.textContent = weatherCodeMap[weather.weathercode] || "🌈";
          tempEl.textContent = `🌡️ ${weather.temperature}°C`;
          windEl.textContent = `💨 ${weather.windspeed} km/h`;
          statusEl.textContent = `Coordinates: ${lat.toFixed(2)}, ${lon.toFixed(2)}`;

          // Change background based on temperature
          if (weather.temperature <= 10) document.body.className = "bg-blue-200 flex items-center justify-center min-h-screen";
          else if (weather.temperature <= 25) document.body.className = "bg-yellow-200 flex items-center justify-center min-h-screen";
          else document.body.className = "bg-red-200 flex items-center justify-center min-h-screen";

          // Optional: reverse geocoding to get city name (OpenStreetMap)
          fetch(`https://nominatim.openstreetmap.org/reverse?lat=${lat}&lon=${lon}&format=json`)
            .then(res => res.json())
            .then(locData => {
              cityEl.textContent = locData.address.city || locData.address.town || locData.address.village || "Unknown Location";
            });
        })
        .catch(err => {
          statusEl.textContent = "Failed to fetch weather data";
          console.error(err);
        });
    }

    function error(err) {
      cityEl.textContent = "Unable to get location";
      statusEl.textContent = err.message;
      console.error("Geolocation error:", err);
    }

    getLocation();