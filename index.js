import {create, all} from 'math.js'

const math = create(all);
const display = document.getElementById("display");

function appendToDisplay(input) {
    display.value += input;
}

function clearDisplay(){
    display.value = "";
}

function calculator(){
    display.value = math.evaluate(display.value)
}