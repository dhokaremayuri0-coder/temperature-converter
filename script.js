
let conversionType = "celsius";

// Show Celsius to Fahrenheit
function showCelsius() {

    conversionType = "celsius";

    document.getElementById("inputLabel").innerText = "Enter Celsius (°C)";

    document.getElementById("temperature").value = "";

    document.getElementById("result").innerText = "Your result will appear here";

    document.getElementById("celsiusBtn").classList.add("active");
    document.getElementById("fahrenheitBtn").classList.remove("active");
}


// Show Fahrenheit to Celsius
function showFahrenheit() {

    conversionType = "fahrenheit";

    document.getElementById("inputLabel").innerText = "Enter Fahrenheit (°F)";

    document.getElementById("temperature").value = "";

    document.getElementById("result").innerText = "Your result will appear here";

    document.getElementById("fahrenheitBtn").classList.add("active");
    document.getElementById("celsiusBtn").classList.remove("active");
}


// Convert temperature
function convertTemperature() {

    let temperature = document.getElementById("temperature").value;

    if (temperature === "") {
        document.getElementById("result").innerText =
            "Please enter a temperature";
        return;
    }

    let result;

    if (conversionType === "celsius") {

        result = (Number(temperature) * 9 / 5) + 32;

        document.getElementById("result").innerText =
            result.toFixed(2) + " °F";
    }

    else {

        result = (Number(temperature) - 32) * 5 / 9;

        document.getElementById("result").innerText =
            result.toFixed(2) + " °C";
    }
}
