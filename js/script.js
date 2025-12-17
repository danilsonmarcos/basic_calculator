//function to add
function add(number1, number2) {
    return number1 + number2;
}

//function to substract 
function sub(number1, number2) {
    return number1 - number2;
}

//function to multiply
function multy(number1, number2) {
    return number1 * number2;
}

//function to divide
function divide(number1, number2) {
    return number1 / number2;
}

//seeing if it's working properly 
console.log(`The addition of 1 + 2 = ${add(1, 2)}`);
console.log(`The substraction of 1 - 2 = ${sub(1, 2)}`);
console.log(`The multiplication of 1 x 2 = ${multy(1, 2)}`);
console.log(`The division of 1 / 2 = ${divide(1, 2)}`);
//function for the delete button
function deletingNumber(string) {
    ///the screen 
    const screen = document.getElementById("calculator-screen");
    var elementOnTheScreen = document.getElementById("h2Element");
    //loop that remove all the elements from the last to the first
    console.log("Delete button clicked.");
    string = string.slice(0, -1);
    console.log(`The sliced string ${string}`);
    screen.innerHTML = "";
    elementOnTheScreen.textContent = string;
    screen.appendChild(elementOnTheScreen);
    //when the innerHTML get 24 (the default size) the size of the screen back to its origin 
    if (screen.innerHTML.length == 24) {
        console.log("I'm on the if")
        screen.setAttribute("style", "padding: 20px;");
    }
    //the string must be removed
    return string;
}

//function to clean the screen completely
function clearScreen(string) {
    const screen = document.getElementById("calculator-screen");
    var elementOnTheScreen = document.getElementById("h2Element");
    //loop that remove all the elements from the last to the first
    console.log("Clear button clicked.");
    string = "";
    screen.innerHTML = "";
    elementOnTheScreen.textContent = string;
    screen.appendChild(elementOnTheScreen);
    screen.setAttribute("style", "padding: 20px;");
    return string;
}
//function to show the result on screen 
function showResultOnTheScreen(result, idButton) {
    //the symbol 
    let symbol = "";
    //in case the id button match with some of options bellow the symbol, must be shown 
    switch (idButton) {
        case "sMore":
            symbol = " +  ";
            break;
        case "sMinus":
            symbol = " -  ";
            break;
        case "sBar":
            symbol = " /  ";
            break;
        case "sTimes":
            symbol = " x  ";
            break;
    }
    const screen = document.getElementById("calculator-screen");
    var elementOnTheScreen = document.getElementById("h2Element");
    //loop that remove all the elements from the last to the first
    console.log("result showed on the screen.");
    screen.innerHTML = "";
    elementOnTheScreen.textContent = result + symbol;
    screen.appendChild(elementOnTheScreen);
    screen.setAttribute("style", "padding: 6px;");
}

function symbolClicking(event, arrayOfNumbers, string, lastIdButton) {
    //the first number
    let number0 = 0;
    //the second one 
    let number1 = 0;
    //value for result 
    let result = 0;
    const idButton = event.target.id;
    if (arrayOfNumbers.length < 1) {
        number0 = Number(string.trim());
        //seeing the type of the number
        console.log(`The value of the variable number0 is : ${number0}`);
        //the number will be put into the array 
        arrayOfNumbers[0] = number0;
        //the size of the array 
        console.log(`The size of the array now: ${arrayOfNumbers.length}`);
        console.log(`The first number is : ${arrayOfNumbers[0]}`);
        if (idButton == "sEqual") {
            console.log("The result must be shown equal as the only number presented earlier");
        } else {
            console.log("One more time to see the symbol button option.");
        }
        string = clearScreen(string);
    } else {
        console.log(`The idButton is ${lastIdButton}`);
        //if the button clicked it's a symbol, the element into the calculator screen, must be removed
        console.log("I'm on symbol section");
        //the entire array 
        number1 = Number(string.trim());
        //seeing the type of the number
        console.log(`The value of the variable number0 is : ${number1}`);
        //the number will be put into the array 
        arrayOfNumbers[1] = number1;
        //the size of the array 
        console.log(`The size of the array now: ${arrayOfNumbers.length}`);
        //the values into the array
        console.log(`The entire array: ${arrayOfNumbers}`);
        //switch for symbols
        switch (lastIdButton) {
            case "sMore":
                //the screen clean 
                string = clearScreen(string);
                //first of all, the sum will be made
                result = add(arrayOfNumbers[0], arrayOfNumbers[1]);
                //then the arrayOfNumbers[0] recieves the result 
                arrayOfNumbers[0] = result;
                //seeing the result 
                console.log(`Result now: ${result}`);
                //the last id button will update here 
                lastIdButton = idButton;
                //showing the result on the screen 
                showResultOnTheScreen(result, idButton);
                break;
            case "sMinus":
                //the screen clean 
                string = clearScreen(string);
                //first of all, the sum will be made
                result = sub(arrayOfNumbers[0], arrayOfNumbers[1]);
                //then the arrayOfNumbers[0] recieves the result 
                arrayOfNumbers[0] = result;
                //seeing the result 
                console.log(`Result now: ${result}`);
                //the last id button will update here 
                lastIdButton = idButton;
                //showing the result on the screen 
                showResultOnTheScreen(result, idButton);
                break;
            case "sBar":
                //the screen clean 
                string = clearScreen(string);
                //first of all, the sum will be made
                result = divide(arrayOfNumbers[0], arrayOfNumbers[1]);
                //then the arrayOfNumbers[0] recieves the result 
                arrayOfNumbers[0] = result;
                //seeing the result 
                console.log(`Result now: ${result}`);
                //the last id button will update here 
                lastIdButton = idButton;
                //showing the result on the screen 
                showResultOnTheScreen(result, idButton);
                break;
            case "sTimes":
                //the screen clean 
                string = clearScreen(string);
                //first of all, the sum will be made
                result = multy(arrayOfNumbers[0], arrayOfNumbers[1]);
                //then the arrayOfNumbers[0] recieves the result 
                arrayOfNumbers[0] = result;
                //seeing the result 
                console.log(`Result now: ${result}`);
                //the last id button will update here 
                lastIdButton = idButton;
                //showing the result on the screen 
                showResultOnTheScreen(result, idButton);
                break;
            case "sEqual":
                console.log("The equal button clicked");
                console.log(`The lastIdButton is ${lastIdButton}`);
                //if the last id button match, must do the operation that must be did 
                switch (lastIdButton) {
                    case "sMore":
                        result = add(arrayOfNumbers[0], arrayOfNumbers[1]);
                        arrayOfNumbers[0] = result;
                        console.log(`Result now: ${result}`);
                        break;
                    case "sMinus":
                        result = sub(arrayOfNumbers[0], arrayOfNumbers[1]);
                        arrayOfNumbers[0] = result;
                        console.log(`Result now: ${result}`);
                        break;
                    case "sBar":
                        result = divide(arrayOfNumbers[0], arrayOfNumbers[1]);
                        arrayOfNumbers[0] = result;
                        console.log(`Result now: ${result}`);
                        break;
                    case "sTimes":
                        result = multy(arrayOfNumbers[0], arrayOfNumbers[1]);
                        arrayOfNumbers[0] = result;
                        console.log(`Result now: ${result}`);
                        break;
                }
                //just show the result on the screen 
                showResultOnTheScreen(result,idButton);
                break;
        }
    }
    return result;
}
//when clicking on buttons, the number of the button (or the symbol of the button) must be seen on the calculator screen 
function numberClicking(event, value) {
    //const that represents the screen
    const screen = document.getElementById("calculator-screen");
    //the const that gets the id
    const idButton = event.target.id;
    //using switch to get the value into the button
    switch (idButton) {
        case "n1":
            value = 1;
            console.log(`Button number ${value} clicked`);
            break;
        case "n2":
            value = 2;
            console.log(`Button number ${value} clicked`);
            break;
        case "n3":
            value = 3;
            console.log(`Button number ${value} clicked`);
            break;
        case "n4":
            value = 4;
            console.log(`Button number ${value} clicked`);
            break;
        case "n5":
            value = 5;
            console.log(`Button number ${value} clicked`);
            break;
        case "n6":
            value = 6;
            console.log(`Button number ${value} clicked`);
            break;
        case "n7":
            value = 7;
            console.log(`Button number ${value} clicked`);
            break;
        case "n8":
            value = 8;
            console.log(`Button number ${value} clicked`);
            break;
        case "n9":
            value = 9;
            console.log(`Button number ${value} clicked`);
            break;
        case "n0":
            value = 0;
            console.log(`Button number ${value} clicked`);
            break;
    }
    const h2Element = document.createElement("h2");
    h2Element.setAttribute("id", "h2Element");
    h2Element.textContent = value;
    screen.setAttribute("style", "padding: 6px;");
    //adding the value, into the screen 
    screen.appendChild(h2Element);
    //returning a value to put on a extern string
    return value;
}
//const that represents an array of numbers 
var arrayOfNumbers = [];
//const that represents all the number buttons
const numberButtons = document.querySelectorAll(".number");
//const that represents all the symbol buttons
const symbolButtons = document.querySelectorAll(".symbol");
//const that represents the delete button
const deleteButton = document.querySelector(".essential.delete");
//const that represents the clear button 
const clearButton = document.querySelector(".essential.clear");
//let that represents the number of clicks
let numberOfClicks = 0;
//deleting element
deleteButton.addEventListener("click", () => {
    string = deletingNumber(string);
    console.log(`The new String value  ${string}`);
});
//cleaning all screen 
clearButton.addEventListener("click", () => {
    string = clearScreen(string);
    //the array will be restarted 
    arrayOfNumbers = [];
});
//a string that save all the values into the text content of the element in the screen 
var string = new String();
const value = 0;
//const that represent the last id button 
let lastIdButton = "";
//variable for the number of numbers 
var numberOfNumbers = 0;
numberButtons.forEach(button => {
    button.addEventListener("click", (event) => {
        string += numberClicking(event, value);
        console.log(`The value of the string now is ${string}`);
    });
});
//variable for the result 
var result = null;
symbolButtons.forEach(button => {
    button.addEventListener("click", (event) => {
        numberOfClicks++;
        result = symbolClicking(event, arrayOfNumbers, string, lastIdButton);
        console.log(`The value of the result now is ${result}`);
        lastIdButton = event.target.id;
        string = "";
    });
});