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
}

createDailyWeather(container, "Monday", "80°", "Sunny");
createDailyWeather(container, "Tuesday", "-20°", "Snow");
createDailyWeather(container, "Wednesday", "35°", "Cloudy");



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