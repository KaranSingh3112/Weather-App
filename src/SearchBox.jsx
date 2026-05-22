import TextField from '@mui/material/TextField';
import Button from '@mui/material/Button';
import "./Search.css"
import { useState } from 'react';

export default function SearchBox({updateInfo}) {
    let [city, setCity] = useState("");
    let [error, setError] = useState(false);
    const API_URL = "https://api.openweathermap.org/data/2.5/weather"
    const  API_KEY = "352c16aca2fcca51c9566d01c9d9bce2"

    let getWeatherInfo = async () => {
        try {
            let response = await fetch(`${API_URL}?q=${city}&appid=${API_KEY}&units=metric`);
            let jsonResponse = await response.json();
            let result = {
            city: city,
            temp: jsonResponse.main.temp,
            tempMin: jsonResponse.main.temp_min,
            tempMax: jsonResponse.main.temp_max,
            humidity: jsonResponse.main.humidity,
            feelsLike: jsonResponse.main.feels_like,
            weather: jsonResponse.weather[0].description,
        }
        console.log(result);
        return result;
        } catch (err) {
            throw err;
        }
    }

    let handleCity = (event) => {
        setCity(event.target.value)
    }

    let handleSubmit = async (event) => {
        try {
            event.preventDefault()
            console.log(city);
            setCity("");
            let info = await getWeatherInfo()
            updateInfo(info)
        } catch (error) {
            setError(true);
        }
    }
    return (
        <div className='SearchBox'>
            <form onSubmit={handleSubmit}>
                <h3>Search for the weather</h3>
                <TextField id="city" label="City name " variant="outlined" required value={city} onChange={handleCity}/>
                <br /><br />
                <Button variant="contained" type='submit'>
                    Search
                </Button>
                {
                    error && <p style={{color:"red"}}>No such place their in our API</p>
                }
            </form>
        </div>
    )
}