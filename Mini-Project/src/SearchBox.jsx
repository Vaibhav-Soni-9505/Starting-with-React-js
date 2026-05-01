import TextField from "@mui/material/TextField";
import Button from "@mui/material/Button";
import "./SearchBox.css";
import { useState,useEffect } from "react";

export default function SearchBox({ updateWeatherInfo }) {
  
  let [city, setCity] = useState("");
  let [error, setError] = useState(false);
  
  const API_URL = "https://api.openweathermap.org/data/2.5/weather";
  const API_KEY = "d2cebfc6da240c229a6c09c479efe407";

  let getWeatherInfo = async () => {
    try {
      let response = await fetch(
        `${API_URL}?q=${city}&appid=${API_KEY}&units=metric`,
      );
      let jsonResponse = await response.json();
      let result = {
        city: city,
        temp: jsonResponse.main.temp,
        tempMin: jsonResponse.main.temp_min,
        tempMax: jsonResponse.main.temp_max,
        humidity: jsonResponse.main.humidity,
        feelsLike: jsonResponse.main.feels_like,
        description: jsonResponse.weather[0].description,
      };
      console.log(result);
      setError(false)
      return result;
    } catch (err) {
      throw err;
    }
  };

  let handleInput = (evt) => {
    setCity(evt.target.value);
  };

  let handleFormSubmit = async (evt) => {
    try {
      evt.preventDefault();
      console.log(city);
      setCity("");
      let newInfo = await getWeatherInfo();
      updateWeatherInfo(newInfo);
    } catch (err) {
      setError(true);
    }
  };

  return (
    <div className="SearchBox">
      <form onSubmit={handleFormSubmit}>
        <TextField
          id="city"
          label="City name"
          variant="outlined"
          value={city}
          onChange={handleInput}
          required
        />
        <br />
        <br />
        <Button variant="contained" type="submit">
          Search
        </Button>
      </form>
      {error &&<p>"No such place exits in our API"</p>}
    </div>
  );
}
