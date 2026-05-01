import SearchBox from "./SearchBox";
import InfoBox from "./InfoBox";
import { useState } from "react";

export default function WeatherApp() {
  const [weatherInfo, setWeatherInfo] = useState({
    city: "Jodhpur",
    description: "few clouds",
    feelsLike: 39.61,
    humidity: 12,
    temp: 42.07,
    tempMax: 42.07,
    tempMin: 42.07,
  });

  let updateWeatherInfo = (newInfo) => {
    setWeatherInfo(newInfo);
  };

  return (
    <div>
      <h2 style={{ textAlign: "center" }}>Weather App By Vaibhav</h2>
      <SearchBox updateWeatherInfo={updateWeatherInfo} />
      <InfoBox info={weatherInfo} />
    </div>
  );
}
