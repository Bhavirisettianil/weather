function weatherInfo(event){
    event.preventDefault();
    //alert("connected")
    let inputValue = document.getElementById('info').value;
    //alert(inputValue)
    let apiKey="fe2f231536877fef628af6eacf598581";
    axios.get(`https://api.openweathermap.org/data/2.5/weather?q=${inputValue}&appid=${apiKey}&units=metric`)
    .then((result)=>{
        console.log(result);
        document.getElementById('display').innerHTML=`<h2>Weather info for ${inputValue} </h2>
        <h3>city :${result.data.name}</h3>
        <h3>Temperature :${result.data.main.temp} <sup>0</sup>C</h3>
        <h3>Weather :${result.data.weather[0].description}</h3>`;
    })
    .catch(()=>{
        console.log("enter valid city name");
        
    })
}
function weatherInfo(event) {
    event.preventDefault();
    let inputValue = document.getElementById('info').value.trim();
    let apiKey = "fe2f231536877fef628af6eacf598581";

    if (!inputValue) {
        document.getElementById('display').innerHTML = `<p style="color:red">⚠️ Please enter a city name.</p>`;
        return;
    }

    axios.get(`https://api.openweathermap.org/data/2.5/weather?q=${inputValue}&appid=${apiKey}&units=metric`)
    .then((result) => {
        let weather = result.data.weather[0].main.toLowerCase();
        let body = document.body;

        // Reset background classes & symbols
        body.className = "";
        let oldSymbols = document.querySelectorAll(".weather-symbol");
        oldSymbols.forEach(el => el.remove());

        // Apply background & symbols
        if (weather.includes("sun") || weather.includes("clear")) {
            body.classList.add("sunny");
            createSymbol("☀️", 1, "sun-symbol");
        } 
        else if (weather.includes("rain")) {
            body.classList.add("rainy");
            for (let i = 0; i < 10; i++) createSymbol("💧", i, "raindrop");
        } 
        else if (weather.includes("cloud")) {
            body.classList.add("cloudy");
            for (let i = 0; i < 3; i++) createSymbol("☁️", i, "cloud");
        } 
        else if (weather.includes("storm") || weather.includes("thunder")) {
            body.classList.add("stormy");
            for (let i = 0; i < 2; i++) createSymbol("⚡", i, "lightning");
        }

        // Show weather info
        document.getElementById('display').innerHTML = `
            <h2>Weather in ${result.data.name}</h2>
            <h3>🌡 ${result.data.main.temp} &deg;C</h3>
            <h3>☁️ ${result.data.weather[0].description}</h3>
            <img src="http://openweathermap.org/img/wn/${result.data.weather[0].icon}@2x.png" alt="weather icon">
        `;
    })
    .catch(() => {
        document.getElementById('display').innerHTML = `<p style="color:red">❌ City not found. Try again!</p>`;
    });
}

/* Function to create weather symbols dynamically */
function createSymbol(symbol, i, type) {
    let div = document.createElement("div");
    div.classList.add("weather-symbol", type);
    div.innerHTML = symbol;
    div.style.left = Math.random() * 100 + "vw"; // random horizontal position
    div.style.animationDelay = (Math.random() * 3) + "s";
    document.body.appendChild(div);
}
