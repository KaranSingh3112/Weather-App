import { useState } from "react";
import InfoBox from "./InfoBox";
import SearchBox from "./SearchBox";

export default function WeatherApp(){
    let [weather, setWeather] = useState({
        city: "Delhi",
        feelsLike: 39.45,
        humidity: 20,
        temp: 40.05,
        tempMax: 40.05,
        tempMin: 40.05,
        weather: "haze"
    })

    let newWeather = (result) => {
        setWeather(result)
    }
    return(
        <>
            <SearchBox updateInfo={newWeather} />
            <InfoBox info={weather} />
        </>
    )
}