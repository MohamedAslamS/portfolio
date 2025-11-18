import { useEffect, useState } from "react";
import "./App.css";

// Images

import searchIcon from "./assets/search.svg";
import humidityIcon from "./assets/humidity.svg";
import windIcon from "./assets/wind.svg";
import rainIcon from "./assets/rain.svg";
import snowIcon from "./assets/snow.svg";
import clearDayIcon from "./assets/clear-day.svg";
import cloudIcon from "./assets/cloudy-day.svg";
import cloudyDrizzleIcon from "./assets/cloudy-day-drizzle.svg";

let WeatherDetail = ({
  icon,
  degree,
  city,
  country,
  lat,
  lon,
  humidity,
  wind,
}) => {
  return (
    <>
      <div className="image">
        <img src={icon} alt="images" />
      </div>
      <div className="degree">{degree}°C</div>
      <div className="city">{city}</div>
      <div className="country">{country}</div>
      <div className="cord">
        <div>
          <span className="lat">Latitude</span>
          <span>{lat}</span>
        </div>
        <div>
          <span className="log">Longitude</span>
          <span>{lon}</span>
        </div>
      </div>
      <div className="data-container">
        <div className="element">
          <img src={humidityIcon} alt="humidity" className="icon" />
          <div className="data">
            <div className="humidity-percent">{humidity}%</div>
            <div className="text">Humidity</div>
          </div>
        </div>
        <div className="element">
          <img src={windIcon} alt="wind" className="icon" />
          <div className="data">
            <div className="wind-percent">{wind}km/h</div>
            <div className="text">Wind Speed</div>
          </div>
        </div>
      </div>
    </>
  );
};

function App() {
  let Api_Key = "0eee6e051bf6306df9095afc4e5d146f";

  let [icon, setIcon] = useState(clearDayIcon);
  let [temp, setTemp] = useState(0);
  let [city, setCity] = useState("Pudukkottai");
  let [country, setCountry] = useState("IN");
  let [lat, setLat] = useState(0);
  let [lon, setLon] = useState(0);
  let [input, setInput] = useState("Pudukkottai");
  let [humidity, setHumidity] = useState(0);
  let [wind, setWind] = useState(0);
  let [cityNotFound, setCityNotFound] = useState(false);
  let [isLoading, setIsLoading] = useState(false);

  const weatherIconMap = {
    "01d": clearDayIcon,
    "01n": clearDayIcon,
    "02d": cloudIcon,
    "02n": cloudIcon,
    "03d": cloudyDrizzleIcon,
    "03n": cloudyDrizzleIcon,
    "04d": cloudyDrizzleIcon,
    "04n": cloudyDrizzleIcon,
    "09d": rainIcon,
    "09n": rainIcon,
    "10d": rainIcon,
    "10n": rainIcon,
    "13d": snowIcon,
    "13n": snowIcon,
  };

  let search = async () => {
    let url = `https://api.openweathermap.org/data/2.5/weather?q=${input}&appid=${Api_Key}&units=metric`;

    try {
      setIsLoading(true);
      let responce = await fetch(url);
      let data = await responce.json();

      if (data.cod === "404") {
        setCityNotFound(true);
        setIsLoading(false);
        throw new Error("City Not Found");
        return;
      }

      setTemp(Math.floor(data.main.temp));
      setCity(data.name);
      setCountry(data.sys.country);
      setLat(data.coord.lat);
      setLon(data.coord.lon);
      setHumidity(data.main.humidity);
      setWind(data.wind.speed);
      let weatherIconCode = data.weather[0].icon;
      setIcon(weatherIconMap[weatherIconCode] ||clearDayIcon );
      setIsLoading(false);
    } catch (error) {
      console.log(error.message);
    } finally {
      setIsLoading(false);
    }
  };

  let handleInput = (event) => {
    setInput(event.target.value);
  };

  let handleKeyDown = (event) => {
    if (event.key === "Enter") {
      search();
    }
  };

  useEffect(()=>{
    search()
  },[])

  return (
    <>
      <div className="container">
        <div className="input-container">
          <input
            type="text"
            className="inputBox"
            placeholder="Enter the City"
            value={input}
            onChange={handleInput}
            onKeyDown={handleKeyDown}
          />
          <div className="searchIcon">
            <img src={searchIcon} alt="searchIcon" onClick={() => search()} />
          </div>
        </div>
        <WeatherDetail
          icon={icon}
          degree={temp}
          city={city}
          country={country}
          lat={lat}
          lon={lon}
          humidity={humidity}
          wind={wind}
        />
      </div>
    </>
  );
}

export default App;
