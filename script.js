function addFunction(a,b){return a+b}
console.log(addFunction(2,2))

function subtractFunction(a,b){return a-b}
console.log(subtractFunction(2,2))

function multiplyFunction(a,b){return a*b}
console.log(multiplyFunction(2,2))

function divideFunction(a,b){return a/b}
console.log(divideFunction(2,2))

function operate(operator,a,b)                    {
if (operator === "+"){return addFunction     (a,b)} else
if (operator === "-"){return subtractFunction(a,b)} else
if (operator === "*"){return multiplyFunction(a,b)} else
if (operator === "/"){return divideFunction  (a,b)}
                                                  }