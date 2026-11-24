// let day1weather = document.querySelector("#day1weather"); made these, might need it later. or maybe not. who knows
// let day1temp = document.querySelector("#day1temp");

// let day2weather = document.querySelector("#day2weather");
// let day2temp = document.querySelector("#day2temp");

// let day3weather = document.querySelector("#day3weather");
// let day3temp = document.querySelector("#day3temp");

let container = document.querySelector(".container");

function createDailyWeather(container, dateText, tempText, weatherText){
    let card = document.createElement("div");
    card.className = "card";

    let date = document.createElement("h2") 
    date.textContent = dateText;

    let temp = document.createElement("p")
    temp.textContent = tempText;
    
    let weather = document.createElement("p")
    weather.textContent = weatherText;


    card.append(date,temp,weather);
    container.append(card);
}

createDailyWeather(container, "Monday", "80°", "Sunny");
createDailyWeather(container, "Tuesday", "-20°", "Snow");
createDailyWeather(container, "Wednesday", "35°", "Cloudy");