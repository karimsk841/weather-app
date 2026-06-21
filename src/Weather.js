import React, { useState } from 'react'
import axios from 'axios'

export default function Weather() {
    const [city,setCity] = useState();
    const[weather, setWeather] = useState();
    const handleCityChange = (event) => {
        setCity(event.target.value);
    }
    const fetchWeather = async () => {
        try{
            const response = await axios.get(`https://api.openweathermap.org/data/2.5/weather?q=${city}&units=metric&appid=${'335b25b29b870055c8f0bf7fd44282ee'}`)
         setWeather(response);
        }
        catch(error){
            console.log("Error fetching weather data", error)

        }
    }


    console.log(weather, 'weather')
    const handleClick =() => {
        fetchWeather();
    }
    return (
        <div className='weather-container'>
            <input type='text' placeholder='Enter City Name' onChange=
            {handleCityChange} />
            <button onClick={handleClick}>Get Weather</button>
            {weather &&  <>
            <div className ='weather-info'>
                <h3>{weather.data.name}</h3>
                <p>Temp is {weather.data.main.temp} °c</p>
                <p>{weather.data.weather[0].description}</p>



                </div>
                </>}


        </div>
    )
}