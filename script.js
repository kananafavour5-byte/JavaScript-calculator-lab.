//Array to keep track of all previous calculations
let history = [];

    //Function to push calculation to history
    function addToHistory(operation, a, b, result) {
    let calculation = {
        operation: operation, //Type of operation
        operands: [a, b], //numbers used
        result: result   //result of the calculation
    }
    //Add calculation to history
    history.push(calculation);
}
//Function to add two numbers
function add(a, b) {
    let result = a + b;
    //Store calculation as object
    addToHistory("add", a, b, result);
    //Return the result
    return result;
}

//Function to subtract two numbers
function subtract(a, b) {
    let result = a - b;
    //Store calculation as object
    addToHistory("subtract", a, b, result);
    //Return the result
    return result;
}

//Function to multiply two numbers
function multiply(a, b) {
    let result = a * b;
    //Store calculation as object
    addToHistory("multiply", a, b, result);
    //Return the result
    return result;
}

//Function to divide two numbers
function divide(a, b) {
    //Check for division by zero
    if (b === 0) {
        return "Error: Cannot divide by zero."; //Return error message
    }
    //Calculate the result
    let result = a / b;
    //Store calculation as object
    addToHistory("divide", a, b, result);
    //Return the result
    return result;
}
function displayHistory() {
    //Check if history is empty
    if (history.length === 0) {
        console.log("No calculations yet.");
        //Exit the function if there are no calculations to display
        return;
    }
    console.log("Calculation History:");
    //Loop through history and display each calculation
    history.forEach((calculation, index) => {
        console.log(`${index + 1}: ${calculation.operands[0]} ${calculation.operation} ${calculation.operands[1]} = ${calculation.result}`);
    });
}



//Testing my calculator functions
console.log(add(5, 3));
console.log(subtract(10, 4));
console.log (multiply(6, 7));
console.log(divide(20, 5));
console.log(divide(10, 0));
console.log(history); //Display calculation history
displayHistory(); //Display calculation history in a readable format

