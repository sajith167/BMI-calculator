function calculateBMI() {

    let weight = parseFloat(document.getElementById("weight").value);
    let height = parseFloat(document.getElementById("height").value);

    if(!weight || !height){
        alert("Please enter valid values");
        return;
    }

    let heightInMeter = height / 100;

    let bmi = weight / (heightInMeter * heightInMeter);

    let status = "";
    let resultCard = document.getElementById("result");

    if(bmi < 18.5){
        status = "Underweight";
        resultCard.style.borderLeft = "6px solid orange";
    }
    else if(bmi < 25){
        status = "Normal Weight";
        resultCard.style.borderLeft = "6px solid green";
    }
    else if(bmi < 30){
        status = "Overweight";
        resultCard.style.borderLeft = "6px solid gold";
    }
    else{
        status = "Obese";
        resultCard.style.borderLeft = "6px solid red";
    }

    document.getElementById("bmiValue").innerText = bmi.toFixed(2);
    document.getElementById("status").innerText = status;
}