import SearchBox from './Searchbox'
import InfoCard from './InfoCard'
import {useState} from 'react'
import './WeatherBox.css'
export default function WeatherBox(){
let [weatherInfo,setWeatherInfo]=useState({
     city:'Haryana',
        humidity:55,
        feelsLike: 35.15,
        pressure: 1001,
        temp: 31.76 ,
        weather: "overcast clouds"
});
 let update=(info)=>{
    setWeatherInfo(info);
 }
    return (
        <div className='box'>
        <SearchBox update={update}/><br></br>
        <InfoCard weatherInfo={weatherInfo}/>
       </div>
    );
}