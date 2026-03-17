const apiKey = "61270ab8649d5c2080591cd91f64e258";

function getWeather(){

const city = document.getElementById("cityInput").value.trim();

const url = `https://api.openweathermap.org/data/2.5/weather?q=${city}&appid=${apiKey}&units=metric`;

fetch(url)
.then(response => response.json())
.then(data => {

if (data.cod != 200) {
    alert("City not found. Please enter a valid city.");
    return;
}

document.getElementById("city").innerText = data.name;

document.getElementById("temperature").innerText =
"Temperature: " + data.main.temp + " °C";

document.getElementById("description").innerText =
"Condition: " + data.weather[0].description;

document.getElementById("humidity").innerText =
"Humidity: " + data.main.humidity + "%";

})
.catch(error => {
alert("Error fetching weather data");
});

}