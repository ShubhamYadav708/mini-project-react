import InfoBox from './InfoBox';
import SearchBox from './SearchBox';
import { useState } from 'react';
export default function WeatherApp(){
    const [weatherInfo,setWeatherInfo]=useState({
        city:"Chandigarh",
        temp: 10.65,
        tempMax: 10.7,
        tempMin: 10.5,
        humidity: 70,
        feelsLike: 9,
        weather: "Clear sky",
    });
    let updateInfo=(result)=>{
        setWeatherInfo(result);
    }
    return(
    <div style={{textAlign:"center"}}>
        <h2>Weather App</h2>
        <SearchBox updateInfo={updateInfo}/>
        <InfoBox info={weatherInfo}/>
    </div>
    );
}