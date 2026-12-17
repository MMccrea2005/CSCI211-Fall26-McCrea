// Full link to chosen paramters for comparison
//normal link to construct it later
const fullUrl = "https://api.open-meteo.com/v1/forecast?latitude=47.5002,46.8721,45.7833&longitude=-111.3008,-113.994,-108.5007&daily=weather_code,temperature_2m_max,temperature_2m_min&timezone=America%2FDenver"
const url =  "https://api.open-meteo.com/v1/forecast"


// Open Meteo weather codes
const WEATHER_CODES = {
0: "Clear sky",
1: "Mostly clear",
2: "Partly cloudy",
3: "Overcast",
45: "Fog",
48: "Freezing fog",
51: "Light drizzle",
53: "Drizzle",
55: "Heavy drizzle",
61: "Light rain",
63: "Rain",
65: "Heavy rain",
71: "Light snow",
73: "Snow",
75: "Heavy snow",
80: "Rain showers",
81: "Heavy rain showers",
85: "Snow showers",
95: "Thunderstorm"
};


// Define 3 cities
const cities = {
    greatFalls: {
        latitude: 47.48983,
        longitude: -111.31442
    },
    missoula: {
        latitude: 46.8641,
        longitude: -113.98408
    },
    billings: {
        latitude: 45.784683,
        longitude: -108.50551
    }
}

// Get the URL
async function getJSON(url) {
    const response = await fetch(url);
    if (!response.ok){
        throw new error(`Request failed: ${response.status}`)
    }
    return response.json();
}


// Search parameters with  URL
let statusMsg = document.querySelector("#status");
function showStatus(message){
    statusMsg.textContent = message
}

async function getWeather(cities){

    showStatus("Loading weather");

    try{
        const params = new URLSearchParams({
            latitude: cities.latitude,
            longitude: cities.longitude,
            daily: "weather_code,temperature_2m_max,temperature_2m_min",
            timezone: "America/Denver"
        })
        const data = await getJSON(`${url}?${params}`);
        showStatus("");
        return data;
    } catch (error) {
        console.error(error);
        showStatus("Couldn't get weather. Try again");
    }
}

// converts date object into name of day, used in card creation
function getWeekday(date){
    const dayofWeek = new Date(date).getDay();
    return isNaN(dayofWeek) ? null : 
    ['Sunday','Monday','Tuesday','Wednesday','Thursday','Friday','Saturday'][dayofWeek];
}


// Put the weather data into cards. And also create them
async function setupWeather() {
    const gfWeatherData = await getWeather(cities.greatFalls);
    const days = []
    const cityButton = document.querySelector("#cityButton");


    for (let i = 0; i < 5; i++){
        days.push(createDailyWeather(container, 
            getWeekday(gfWeatherData.daily.time[i+1]), 
            `${gfWeatherData.daily.temperature_2m_max[i]}°C`, 
            `${gfWeatherData.daily.temperature_2m_min[i]}°C`, 
            WEATHER_CODES[gfWeatherData.daily.weather_code[i]],
            gfWeatherData.daily.temperature_2m_max[i],
            gfWeatherData.daily.temperature_2m_min[i]));
    }
    
    threeDays.addEventListener("change", () => {selectAmount(container, days, threeDays, fiveDays);
    });
    fiveDays.addEventListener("change", () => {selectAmount(container, days, threeDays, fiveDays);
    });

    cityButton.addEventListener("change", () => {changeWeather(container, days, cityButton, amountDays);
    });

    metric.addEventListener("change", () => {selectTemp(container, days, metric, imperial);
    });
    imperial.addEventListener("change", () => {selectTemp(container, days, metric, imperial);
    });

    return days;  
}

setupWeather();


// Function to switch city forecast
async function changeWeather(container, days) {
    const gfWeatherData = await getWeather(cities.greatFalls);
    const misWeatherData = await getWeather(cities.missoula);
    const bilWeatherData = await getWeather(cities.billings);
    const cityButton = document.querySelector("#cityButton");
    if (cityButton.value == "GreatFalls") {
        days[0].card.remove()
        days[1].card.remove()
        days[2].card.remove()
        days[3].card.remove()
        days[4].card.remove()
        days.length = 0;
        for (let i = 0; i < 5; i++){
        days.push(createDailyWeather(container, 
            getWeekday(gfWeatherData.daily.time[i+1]), 
            `${gfWeatherData.daily.temperature_2m_max[i]}°C`, 
            `${gfWeatherData.daily.temperature_2m_min[i]}°C`, 
            WEATHER_CODES[gfWeatherData.daily.weather_code[i]],
            gfWeatherData.daily.temperature_2m_max[i],
            gfWeatherData.daily.temperature_2m_min[i]));
        }
        if (temp == "C"){
            for (let i = 0; i < 5; i++){
                days[i].high.textContent = `High: ${days[i].originalHigh}°C`;
                days[i].low.textContent = `Low: ${days[i].originalLow}°C`;
            }
        } 
        if (temp == "F"){
            for (let i = 0; i < 5; i++){
                days[i].high.textContent = `High: ${Math.round(days[i].originalHigh * 1.8 + 32)}°F`;
                days[i].low.textContent = `Low: ${Math.round(days[i].originalLow * 1.8 + 32)}°F`;
            }
        }
        // handle amount of days selector for each seperate city
        if (amountDays === 3){
            days[3].card.remove();
            days[4].card.remove();
        }
    }

    if (cityButton.value == "Missoula") {
        days[0].card.remove()
        days[1].card.remove()
        days[2].card.remove()
        days[3].card.remove()
        days[4].card.remove()
        days.length = 0;
        for (let i = 0; i < 5; i++){
        days.push(createDailyWeather(container, 
            getWeekday(misWeatherData.daily.time[i+1]), 
            `${misWeatherData.daily.temperature_2m_max[i]}°C`, 
            `${misWeatherData.daily.temperature_2m_min[i]}°C`, 
            WEATHER_CODES[misWeatherData.daily.weather_code[i]],
            misWeatherData.daily.temperature_2m_max[i],
            misWeatherData.daily.temperature_2m_min[i]));
        }  
        if (temp == "C"){
            for (let i = 0; i < 5; i++){
                days[i].high.textContent = `High: ${days[i].originalHigh}°C`;
                days[i].low.textContent = `Low: ${days[i].originalLow}°C`;
            }
        } 
        if (temp == "F"){
            for (let i = 0; i < 5; i++){
                days[i].high.textContent = `High: ${Math.round(days[i].originalHigh * 1.8 + 32)}°F`;
                days[i].low.textContent = `Low: ${Math.round(days[i].originalLow * 1.8 + 32)}°F`;
            }
        }
        if (amountDays === 3){
            days[3].card.remove();
            days[4].card.remove();
        } 
    }

    if (cityButton.value == "Billings") {
        days[0].card.remove()
        days[1].card.remove()
        days[2].card.remove()
        days[3].card.remove()
        days[4].card.remove()
        days.length = 0;
        for (let i = 0; i < 5; i++){
        days.push(createDailyWeather(container, 
            getWeekday(bilWeatherData.daily.time[i+1]), 
            `${bilWeatherData.daily.temperature_2m_max[i]}°C`, 
            `${bilWeatherData.daily.temperature_2m_min[i]}°C`, 
            WEATHER_CODES[bilWeatherData.daily.weather_code[i]],
            bilWeatherData.daily.temperature_2m_max[i],
            bilWeatherData.daily.temperature_2m_min[i]));
        } 
        if (temp == "C"){
            for (let i = 0; i < 5; i++){
                days[i].high.textContent = `High: ${days[i].originalHigh}°C`;
                days[i].low.textContent = `Low: ${days[i].originalLow}°C`;
            }
        } 
        if (temp == "F"){
            for (let i = 0; i < 5; i++){
                days[i].high.textContent = `High: ${Math.round(days[i].originalHigh * 1.8 + 32)}°F`;
                days[i].low.textContent = `Low: ${Math.round(days[i].originalLow * 1.8 + 32)}°F`;
            }
        }
        if (amountDays === 3){
            days[3].card.remove();
            days[4].card.remove();
        }
    }

}

// Create current date
let currentDate = new Date();
document.getElementById("currentDate").innerHTML = currentDate.toDateString();


// Function to create cards 

let container = document.querySelector(".container");

function createDailyWeather(container, dateText, highText, lowText, weatherText, originalHigh, originalLow){
    let card = document.createElement("div");
    card.className = "card";

    let date = document.createElement("h2") 
    date.textContent = `${dateText}`;

    let high = document.createElement("p")
    high.textContent = `High: ${highText}`;

    let low = document.createElement("p")
    low.textContent = `Low: ${lowText}`;
    
    let weather = document.createElement("p")
    weather.textContent = weatherText;

    card.append(date,high,low,weather);
    container.append(card);


    // returns each card (day) as an element, and its children (date, temp, high and low) as their own elements. allowing for easy manipulation for temp control 
    return {
        card: card,
        date: date,
        high: high,
        low: low,
        weather: weather,
        originalHigh: originalHigh,
        originalLow: originalLow
    };
}

// Button to switch between light and dark themes

const themeButton = document.querySelector("#themes");

function selectTheme(){

    if (themeButton.value == "light") {
        document.body.classList.remove("theme-dark");
        document.body.classList.add("theme-light");
    }

    if (themeButton.value == "dark") {
        document.body.classList.remove("theme-light");
        document.body.classList.add("theme-dark");
    }
}
themeButton.addEventListener("change", selectTheme);

// Button to switch between 3 days and 5 days of forecast

const threeDays = document.querySelector("#threeDays");
const fiveDays = document.querySelector("#fiveDays");
let amountDays = 5;

function selectAmount(container, days, threeDays, fiveDays){

    if (threeDays.checked == true) {
        days[3].card.remove();
        days[4].card.remove();
        amountDays = 3;
    }
    if (fiveDays.checked == true) {
        container.appendChild(days[3].card);
        container.appendChild(days[4].card);
        amountDays = 5;
    }

    return amountDays;
}

// function to switch between metric and imperial
const metric = document.querySelector("#metric");
const imperial = document.querySelector("#imperial");
let temp = "C";

function selectTemp(container, days, metric, imperial){
    if (metric.checked == true){
        for (let i = 0; i < 5; i++){
            days[i].high.textContent = `High: ${days[i].originalHigh}°C`;
            days[i].low.textContent = `Low: ${days[i].originalLow}°C`;
            temp = "C";
        }
    }
    if (imperial.checked == true){
        for (let i = 0; i < 5; i++){
            days[i].high.textContent = `High: ${Math.round(days[i].originalHigh * 1.8 + 32)}°F`;
            days[i].low.textContent = `Low: ${Math.round(days[i].originalLow * 1.8 + 32)}°F`;
            temp = "F";
        }
    }

    return temp;
}