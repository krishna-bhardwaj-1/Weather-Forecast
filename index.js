const express = require('express');
const app = express();
const PORT = 8000;
const path = require('path');

app.use(express.static(path.join(__dirname,'public')));
app.use(express.json());

app.post('/weather',(req, res) => {
    const {city} = req.body;
    console.log(city);
    
    //call api to find latitude and longitude
    async function getCoordinates(city) {
        try{
            const response=await fetch(`https://api.openweathermap.org/geo/1.0/direct?q=${city}&limit=5&appid=8c7e7cb12b30d857b23f4663411d2542`);
            const data= await response.json();
            res.redirect(`/temp?lat=${data[0].lat}&lon=${data[0].lon}`);
        }
        catch(err){
            console.log(err);
        }
    }
    getCoordinates(city);
});

app.listen(PORT, () => {
    console.log(`Server is running on http://localhost:${PORT}`);
});

app.get('/temp',(req,res)=>{
    let {lat,lon}=req.query;
    async function getWeather(lat,lon){
        try{
            const response=await fetch(`https://api.openweathermap.org/data/2.5/weather?lat=${lat}&lon=${lon}&appid=8c7e7cb12b30d857b23f4663411d2542&units=metric`);
            const data= await response.json();
            res.send(data);
        }
        catch(err){
            console.log(err);
        }
    }
    getWeather(lat,lon);
})