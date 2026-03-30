function addFunction(a,b){return a+b}

function subtractFunction(a,b){return a-b}

function multiplyFunction(a,b){return a*b}

function divideFunction(a, b) {
  if (b === 0) return "ERRO: / 0";
  return a / b;
}

function operate(operator,a,b)                    {
if (operator === "+"){return addFunction     (a,b)} else
if (operator === "-"){return subtractFunction(a,b)} else
if (operator === "*"){return multiplyFunction(a,b)} else
if (operator === "/"){return divideFunction  (a,b)}

return a;
                                                  }



let firstOperand = "";
let secondOperand = "";
let currentOperation = null;
let shouldResetScreen = false;






const display = document.querySelector('#display');

const operatorButtons = document.querySelectorAll('.operator');

const numberButtons = document.querySelectorAll('.number');

numberButtons.forEach(button => {
  button.addEventListener('click', () => {
    
    if (shouldResetScreen) {
      display.textContent = "";
      shouldResetScreen = false;
    }
        
    if (display.textContent === "0") {
      display.textContent = button.textContent;
    } else {
      display.textContent += button.textContent;
    }
  });
});





operatorButtons.forEach(button => {
  button.addEventListener('click', () => {

if (shouldResetScreen) {
        currentOperation = button.textContent;
        return;
    }

    if (currentOperation !== null && !shouldResetScreen) {
      secondOperand = display.textContent;
      const result = operate(currentOperation, Number(firstOperand), Number(secondOperand));
      
      display.textContent = result;
      firstOperand = result.toString();
      secondOperand = "";
    } else {
      firstOperand = display.textContent;
    }

    currentOperation = button.textContent;
    shouldResetScreen = true;
  });
});


const equalsButton = document.querySelector('#equals');

equalsButton.addEventListener('click', () => {
  if (currentOperation === null || shouldResetScreen) return;
  
  secondOperand = display.textContent;

  const result = operate(currentOperation, Number(firstOperand), Number(secondOperand));
  
  display.textContent = roundResult(result);
  firstOperand = result.toString();
  currentOperation = null;
  shouldResetScreen = true;
});

function roundResult(number) {
  if (typeof number === "string") return number; 
  return Math.round(number * 1000) / 1000; }

  const clearButton = document.querySelector('#clear');

clearButton.addEventListener('click', () => {
  display.textContent = "0"; 
  firstOperand = "";         
  secondOperand = "";        
  currentOperation = null;   
  shouldResetScreen = false; 
});