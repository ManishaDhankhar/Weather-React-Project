import TextField from '@mui/material/TextField';
import Button from '@mui/material/Button';
import {useState} from 'react';
import './SearchBox.css'
export default function SearchBox({update}){
    let [city,setCity]=useState("");
    let [err,setErr]=useState(false);
    const API_URL='http://api.openweathermap.org/data/2.5/weather';
    const key_API='924cf0863dd7f28e531d079f5da9f806';

    
    let handleChange=(event)=>{
        setCity(event.target.value);
    }
    let handleSubmit=async(event)=>{
         event.preventDefault();
        try{
            let response=await fetch(`${API_URL}?q=${city}&appid=${key_API}&units=metric`);
    let resJson=await response.json();
    let result={
        city:resJson.name,
        humidity:resJson.main.humidity,
        temp:resJson.main.temp,
        pressure:resJson.main.pressure,
        feelsLike:resJson.main.feels_like,
        weather:resJson.weather[0].description
    }
        update(result);
        setCity("");
        setErr(false);
    }catch(err){
            setErr(true);
        }
    }
    return(
       <div className='weather'>
         <h2>Search weather for City</h2>
        <form onSubmit={handleSubmit}>
         <TextField id="city" label="Enter City Name" variant="outlined" value={city} onChange={handleChange} error={err} helperText={err==true?<h2>Data is not Found</h2>:""}/>
         <br></br><br></br>
         <Button variant="contained" type="submit" >Submit</Button>
         
        </form>
        </div>
    );
}