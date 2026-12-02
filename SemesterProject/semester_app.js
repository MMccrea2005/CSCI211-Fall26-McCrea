// Function to create cards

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

    return card;
}

let day1 = createDailyWeather(container, "Monday", "80°F", "Sunny");
let day2 = createDailyWeather(container, "Tuesday", "-20°F", "Snow");
let day3 = createDailyWeather(container, "Wednesday", "35°F", "Cloudy");
let day4 = createDailyWeather(container, "Thursday", "5°F", "Windy");
let day5 = createDailyWeather(container, "Friday", "27°F", "Rain");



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
        day4.remove();
        day5.remove();
    }
    if (fiveDays.checked == true) {
        container.appendChild(day4);
        container.appendChild(day5);
    }
}
threeDays.addEventListener("change", selectAmount);
fiveDays.addEventListener("change", selectAmount);

// Button to switch between fahrenheight and celsius
const metric = document.querySelector("#metric");
const imperial = document.querySelector("#imperial");

function selectTemp(){
    if (metric.checked == true) {

    }

    if (imperial.checked == true) {
        
    }

}

metric.addEventListener("change", selectTemp);
imperial.addEventListener("change", selectTemp);