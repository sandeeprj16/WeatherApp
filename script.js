const apiKey = "61270ab8649d5c2080591cd91f64e258";

function getWeather() {
    const city = document.getElementById("cityInput").value;

    fetch(`https://api.openweathermap.org/data/2.5/weather?q=${city}&units=metric&appid=${apiKey}`)
    .then(res => res.json())
    .then(data => {

        // if (data.cod !== 200) {
        // alert("City not found ❌");
        // return;
        // }

        // document.getElementById("city").innerText = data.name;
        // document.getElementById("temp").innerText = data.main.temp + "°C";
        // document.getElementById("desc").innerText = data.weather[0].description;

        // document.getElementById("humidity").innerText = data.main.humidity + "%";
        // document.getElementById("wind").innerText = data.wind.speed + " km/h";
        // document.getElementById("feels").innerText = data.main.feels_like + "°C";

        // const icon = data.weather[0].icon;
        // document.getElementById("icon").src =
        // `https://openweathermap.org/img/wn/${icon}@2x.png`;

        // changeBackground(data.weather[0].main);

    

    if (data.cod !== 200) {
        document.getElementById("city").innerText = "❌ City not found";
        document.getElementById("temp").innerText = "";
        document.getElementById("desc").innerText = "";
        document.getElementById("humidity").innerText = "";
        document.getElementById("wind").innerText = "";
        document.getElementById("feels").innerText = "";
        document.getElementById("icon").src = "icons/disaster.png"; // default image
        return;
    }

    document.getElementById("city").innerText = data.name;
    document.getElementById("temp").innerText = data.main.temp + "°C";
    document.getElementById("desc").innerText = data.weather[0].description;

    document.getElementById("humidity").innerText = data.main.humidity + "%";
    document.getElementById("wind").innerText = data.wind.speed + " km/h";
    document.getElementById("feels").innerText = data.main.feels_like + "°C";

    const icon = data.weather[0].icon;
        document.getElementById("icon").src =
        `https://openweathermap.org/img/wn/${icon}@2x.png`;

        changeBackground(data.weather[0].main);
});
}

function changeBackground(weather) {
    const body = document.body;

    if(weather === "Clear") {
        // orange color
        body.style.background = "linear-gradient(135deg,#f7971e,#ffd200)";
    }
    else if(weather === "Clouds") {
        // grey color
        body.style.background = "linear-gradient(135deg,#bdc3c7,#2c3e50)";
    }
    else if(weather === "Rain") {
        // blue color
        body.style.background = "linear-gradient(135deg,#00c6ff,#0072ff)";
    }
    else {
        // defalt color blue
        body.style.background = "linear-gradient(135deg,#1e3c72,#2a5298)";
    }
}
