const display = document.getElementById("display");

function appendToDisplay(input){
    display.value += input;
}

function clearDisplay(){
    display.value = "";
}

function calculate(){
    try{
        display.value = eval(display.value);

        if (!isFinite(display.value)) {
            display.value = "Error";
        }
    }
    catch(error){
        display.value = "Error";
    }
}