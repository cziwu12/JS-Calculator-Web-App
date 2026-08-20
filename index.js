const display = document.getElementById("display");
const operator_list = ['+', '-', '*', '/'];
const operators = {
    '+': (a, b) => a + b,
    '-': (a, b) => a - b,
    '*': (a, b) => a * b,
    '/': (a, b) => a / b
};

function appendToDisplay(input) {
    display.value += input;
}

function clearDisplay(){
    display.value = "";
}

function calculate(){
    try{
        let equation = display.value.split('');
        let prev_char = equation[0];
        let next_result = 0;

        console.log(equation);

        for (let char of equation) {
            console.log(char);
            if (operator_list.includes(char) && operator_list.includes(prev_char)) {
                display.value = 'Error';
                return;
            } else if (operator_list.includes(char) && isDigit(prev_char) && isDigit(equation[equation.indexOf(char)+1])) {
                next_result = operators[char](char, equation[indexOf(char)+1]);
                console.log(next_result);
            }
            prev_char = char;
        }
        equation = equation.join('')
        console.log(parseInt(equation));
        display.value = eval(display.value);
        console.log(display.value);
    }
    catch(error){
        display.value = "Error";
    }
}

function isDigit(char) {
    return char >= 0 && char <= 10;
}

/*
coding plans
centerline vectorization
improve ball site, add more glitches, adding more balls, interact with the glitch bar at the title

*/
