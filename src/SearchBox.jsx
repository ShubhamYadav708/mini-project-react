import TextField from '@mui/material/TextField';
import Button from '@mui/material/Button';
import "./SearchBox.css";
import { useState } from 'react';
export default function SearchBox({updateInfo}){
    let[city,setCity]=useState("");
    let [error,setError]=useState(false);
    const API_URL="http://api.openweathermap.org/data/2.5/weather";
    const API_KEY="2ea77648738f521bf6e5f7c4badffe64";
    let getWeatherInfo=async()=>{
        try{
            let res=await fetch(`${API_URL}?q=${city}&appid=${API_KEY}&units=metric`);
        let jsonRes=await res.json();
        let result={
            city:city,
            temp:jsonRes.main.temp,
            tempMax:jsonRes.main.temp_max,
            tempMin:jsonRes.main.temp_min,
            humidity:jsonRes.main.humidity,
            feelsLike:jsonRes.main.feels_like,
            weather:jsonRes.weather[0].description,
        }
        return result;
        }catch(err){
            throw err;
        }
        
    }
    let handleChange=(e)=>{
        setCity(e.target.value);
    }
    let handleSubmit=async (e)=>{
        try{
            e.preventDefault();
        console.log(city);
        setCity("");
        let newInfo=await getWeatherInfo();
        updateInfo(newInfo);
        }catch(err){
            setError(true);
        }
    }
    return (
        <div className='SearchBox'>
            <form onSubmit={handleSubmit}>
                <TextField id="city" label="City" variant="outlined" value={city} onChange={handleChange}/><br></br>
                <Button variant="contained" size='Large' style={{marginTop:"50px"}} type='Submit'>Search</Button>
            </form>
            {error && <p style={{color:"red"}}> No such place exist</p>}
        </div>
        
    );
}