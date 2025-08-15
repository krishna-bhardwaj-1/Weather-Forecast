const btn=document.querySelector('button');
const input=document.querySelector('input');
const weatherdetail=document.querySelector('.weatherdetail');

btn.addEventListener('click',async(ev)=>{
    ev.preventDefault();
    const city=input.value;
    if(city!==''){
        //send the ajax request to the server
        try{
            const response=await axios.post('/weather',{city});
            const data=response.data; //data.data is the actual weather data
            console.log(data);
            if(!data || data.name.toLowerCase() !== city.toLowerCase()){
                weatherdetail.innerHTML='<h2>Oops bro... Can\'t Fetch</h2>'; // Clear previous weather details
            }
            else{
                weatherdetail.innerHTML=`
                <div class="nametemp">
                    <div class="name">${data.name}</div>
                    <div class="temp">${data.main.temp}</div>
                </div>
                <div class="rawfact">
                    <p>Feels Like: ${data.main.feels_like}</p>
                    <p><img src="https://cdn-icons-png.flaticon.com/256/4148/4148460.png" alt="" height="23px"> Humidity: ${data.main.humidity}%</p>
                    <p>Wind Speed: ${data.wind.speed}</p>
                    <p><img src="https://www.kindpng.com/picc/m/65-657457_wind-direction-arrow-png-transparent-png.png" alt="" height="23px">Wind Direction: ${data.wind.deg}</p>
                    <p>Weather Description: ${data.weather[0].description}</p>
                    <p>Weather Icon : <img src='https://openweathermap.org/img/wn/${data.weather[0].icon}@2x.png' height="20px"></p>
                    <p>Cloudiness Percentage: ${data.clouds.all}</p>
                    <p>Latitude: ${data.coord.lat}</p>
                    <p>Longitude: ${data.coord.lon}</p>
                    <p>Visibility: ${data.visibility/1000} km</p>
                    <p>Timestamp: ${new Date(data.dt*1000).toLocaleString()}</p>
                    <p><img src="https://media.istockphoto.com/id/1369151900/vector/sun-symbol-icon.jpg?s=612x612&w=0&k=20&c=gZpCjSejt-vAFIiNDx-8ixgVgNT8KX492LxyTxvoLf4=" alt="" height="23px">Sunrise Time: ${new Date(data.sys.sunrise*1000).toLocaleTimeString()}</p>
                    <p><img src="https://media.istockphoto.com/id/898271628/vector/sun-icon.jpg?s=612x612&w=0&k=20&c=wbT1LYJnGFma_kZDSYtZXGaWQzqvb94OEjp4EWnLlLE=" alt="" height="23px">Sunset Time: ${new Date(data.sys.sunset*1000).toLocaleTimeString()}</p>
                    <p>Timezone Offset: ${data.timezone}</p>
                </div>`
            }   
            
        }
        catch(err){
            console.log(err);
        }
        input.value='';
    } else {
        document.querySelector('.result').innerHTML='City name to daal de bhai! 🙃';
    }
});