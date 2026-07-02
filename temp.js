function convertTemperature(){

    let temperature = Number(document.getElementById("temp").value);
    let type = document.getElementById("conversion").value;
    let answer;

    if(isNaN(temperature)){
        document.getElementById("result").innerHTML = "Please enter a valid temperature.";
        return;
    }

    if(type=="ctof"){
        answer = (temperature * 9/5) + 32;
        document.getElementById("result").innerHTML =
        temperature + " °C = " + answer.toFixed(2) + " °F";
    }
    else{
        answer = (temperature - 32) * 5/9;
        document.getElementById("result").innerHTML =
        temperature + " °F = " + answer.toFixed(2) + " °C";
    }

}