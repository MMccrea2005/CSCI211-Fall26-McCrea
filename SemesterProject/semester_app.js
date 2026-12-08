// API call to weather service
const fullUrl = "https://api.open-meteo.com/v1/forecast?latitude=47.5002,46.8721,45.7833&longitude=-111.3008,-113.994,-108.5007&daily=weather_code,temperature_2m_max,temperature_2m_min&timezone=America%2FDenver"
const url =  "https://api.open-meteo.com/v1/forecast"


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
        throw error(`Requested failed: ${response.status}`)
    }
    return response.json();
}


// Search parameters with  URL
async function getWeather(cities){
    const params = new URLSearchParams({
        latitude: cities.latitude,
        longitude: cities.longitude,
        daily: "weather_code,temperature_2m_max,temperature_2m_min",
        timezone: "America/Denver"
    })
    const data = await getJSON(`${url}?${params}`);
    return data;
}

async function testWeather() {
    const weatherData = await getWeather(cities.greatFalls);
    console.log(weatherData.daily.temperature_2m_max[0]);
}

testWeather();


// defining weather variables. looks like a lot but should allow easy transfer of json to workable variables

let day1date = "Monday"
let day1high = 30
let day1low = 20
let day1weather = "Sunny"

let day2date = "Tuesday"
let day2high = 30
let day2low = 20
let day2weather = "Snow"

let day3date = "Wednesday"
let day3high = 30
let day3low = 20
let day3weather = "Cloudy"

let day4date = "Thursday"
let day4high = 30
let day4low = 20
let day4weather = "Windy"

let day5date = "Friday"
let day5high = 30
let day5low = 20
let day5weather = "Rain"


// Function to create cards 

let container = document.querySelector(".container");

function createDailyWeather(container, dateText, highText, lowText, weatherText){
    let card = document.createElement("div");
    card.className = "card";

    let date = document.createElement("h2") 
    date.textContent = dateText;

    let high = document.createElement("p")
    high.textContent = highText;

    let low = document.createElement("p")
    low.textContent = lowText;
    
    let weather = document.createElement("p")
    weather.textContent = weatherText;

    card.append(date,high,low,weather);
    container.append(card);


    // returns each card (day) as an element, and its children (date, temp, weather) as their own elements. allowing for easy manipulation for temp control 
    return {
        card: card,
        date: date,
        high: high,
        low: low,
        weather: weather
    };
}

let day1 = createDailyWeather(container, day1date, day1high, day1low, day1weather);
let day2 = createDailyWeather(container, day2date, day2high, day2low, day2weather);
let day3 = createDailyWeather(container, day3date, day3high, day3low, day3weather);
let day4 = createDailyWeather(container, day4date, day4high, day4low, day4weather);
let day5 = createDailyWeather(container, day5date, day5high, day5low, day5weather);

let fullForecast = [day1, day2, day3, day4, day5];
let len = fullForecast.length;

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


function selectAmount(){

    if (threeDays.checked == true) {
        day4.card.remove();
        day5.card.remove();
    }
    if (fiveDays.checked == true) {
        container.appendChild(day4.card);
        container.appendChild(day5.card);
    }
}
threeDays.addEventListener("change", selectAmount);
fiveDays.addEventListener("change", selectAmount);





// Button to switch between fahrenheight and celsius
// Missing a way to tell what measurement we're on, on page load, add later. Starts in celsius. The logic is done for now though
// const metric = document.querySelector("#metric");
// const imperial = document.querySelector("#imperial");

// function selectTemp(){
//     if (metric.checked == true) {
//         day1.temp.textContent = day1temp;
//         day2.temp.textContent = day2temp;
//         day3.temp.textContent = day3temp;
//         day4.temp.textContent = day4temp;
//         day5.temp.textContent = day5temp;
//     }

//     if (imperial.checked == true) {
//         day1.temp.textContent = (day1temp * 1.8) + 32;
//         day2.temp.textContent = (day2temp * 1.8) + 32;
//         day3.temp.textContent = (day3temp * 1.8) + 32;
//         day4.temp.textContent = (day4temp * 1.8) + 32;
//         day5.temp.textContent = (day5temp * 1.8) + 32;
//     }

// }

// metric.addEventListener("change", selectTemp);
// imperial.addEventListener("change", selectTemp);