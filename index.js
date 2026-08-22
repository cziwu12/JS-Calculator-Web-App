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
        const input = display.value;

        const tokens = input.match(/(\d+\.?\d*|[+\-*/])/g);
        if (!tokens || tokens.join('') !== input) {
            display.value = 'Error';
            return;
        }  

        let i = 0;
        while (i < tokens.length) {
            if (tokens[i] === '*' || tokens[i] === '/') {
                const prev = parseFloat(tokens[i - 1]);
                const next = parseFloat(tokens[i + 1]);

                if (isNaN(prev) || isNaN(next)) throw new Error();

                const res =  tokens[i] === '*' ? prev * next : prev / next;
                tokens.splice(i - 1, 3, res);
                i--; 
            } else {
                i++;
            }
        }

        let result = parseFloat(tokens[0]);
        for (let j = 1; j < tokens.length; j += 2) {
            const op = tokens[j];
            const next = parseFloat(tokens[j + 1]);

            if (isNaN(next)) throw new Error();

            if (op === '+') result += next;
            if (op === '-') result -= next;
        }

        display.value = isNaN(result) ? 'Error' : result;
    } catch(e) {
        display.value = "Error";
    }
}


