const convertBtn =
document.getElementById("convertBtn");

const resetBtn =
document.getElementById("resetBtn");

/* Convert Function */

function convertTemperature(){

  const temperature =
  document.getElementById("temperature").value;

  const unit =
  document.getElementById("unit").value;

  const result =
  document.getElementById("result");

  /* Validation */

  if(
    temperature === "" ||
    isNaN(temperature)
  ){

    result.innerHTML =
    "Enter valid number";

    result.style.color =
    "#ffd6d6";

    return;
  }

  let convertedTemp;

  /* Celsius → Fahrenheit */

  if(unit === "c_to_f"){

    convertedTemp =
    (temperature * 9/5) + 32;

    result.innerHTML =
    convertedTemp.toFixed(2) + " °F";
  }

  /* Celsius → Kelvin */

  else if(unit === "c_to_k"){

    convertedTemp =
    parseFloat(temperature) + 273.15;

    result.innerHTML =
    convertedTemp.toFixed(2) + " K";
  }

  /* Fahrenheit → Celsius */

  else if(unit === "f_to_c"){

    convertedTemp =
    (temperature - 32) * 5/9;

    result.innerHTML =
    convertedTemp.toFixed(2) + " °C";
  }

  /* Fahrenheit → Kelvin */

  else if(unit === "f_to_k"){

    convertedTemp =
    ((temperature - 32) * 5/9) + 273.15;

    result.innerHTML =
    convertedTemp.toFixed(2) + " K";
  }

  /* Kelvin → Celsius */

  else if(unit === "k_to_c"){

    convertedTemp =
    temperature - 273.15;

    result.innerHTML =
    convertedTemp.toFixed(2) + " °C";
  }

  /* Kelvin → Fahrenheit */

  else if(unit === "k_to_f"){

    convertedTemp =
    ((temperature - 273.15) * 9/5) + 32;

    result.innerHTML =
    convertedTemp.toFixed(2) + " °F";
  }

  result.style.color = "white";

  /* Result Animation */

  const resultBox =
  document.querySelector(".result-box");

  resultBox.style.animation =
  "none";

  setTimeout(() => {

    resultBox.style.animation =
    "pop 0.5s ease";

  }, 10);

}

/* Convert Button */

convertBtn.addEventListener(
  "click",
  convertTemperature
);

/* Reset Button */

resetBtn.addEventListener(
  "click",
  function(){

    /* Clear Input */

    document
    .getElementById("temperature")
    .value = "";

    /* Reset Result */

    document
    .getElementById("result")
    .innerHTML = "--";

    /* Reset Result Color */

    document
    .getElementById("result")
    .style.color = "white";

    /* Reset Dropdown */

    document
    .getElementById("unit")
    .selectedIndex = 0;

  }
);