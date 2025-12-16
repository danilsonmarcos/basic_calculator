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

//when clicking on buttons, the number of the button (or the symbol of the button) must be seen on the calculator screen 
function clicking(event, value) {
    //const that represents the screen
    const screen = document.getElementById("calculator-screen");
    //the const that gets the id
    const idButton = event.target.id;
    //if the button clicked it's a symbol, the element into the calculator screen, must be removed
    if (idButton == "sMore" || idButton == "sMinus" || idButton == "sBar" || idButton == "sTimes" || idButton == "sEqual") {
        console.log("I'm on symbol section now");
        //the element into the screen must be removed
        const elementOnTheScreen = document.querySelector(".h2Element");
        //remove the element if exist
        console.log(`The element ${elementOnTheScreen} removed `);
        elementOnTheScreen.remove();
        screen.innerHTML = ""; 
    }
    //first number put 
    const firstNumber = 0;
    //second number put 
    const secondNumber = 0;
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
        case "sMore":
            console.log(`Button ${value} clicked`);
            break;
        case "sMinus":
            console.log(`Button ${value} clicked`);
            break;
        case "sTimes":
            console.log(`Button ${value} clicked`);
            break;
        case "sBar":
            console.log(`Button ${value} clicked`);
            break;
        case "sEqual":
            console.log(`Button ${value} clicked`);
            break;
    }
    //now we have to add the value into the screen
    //now we need to add some html code into the calculator-screen that represents each button 
    //but before, the element into the screen must be an h2 element type 
    const h2Element = document.createElement("h2")
    h2Element.setAttribute("id","h2Element");
    h2Element.innerHTML = value;
    screen.setAttribute("style", "padding: 6px;");
    //adding the value, into the screen 
    screen.appendChild(h2Element);
}

//const that represents all of the button 
const buttons = document.querySelectorAll("button");
const value = 0;
buttons.forEach(button => {
    button.addEventListener("click", (event) => {
        clicking(event, value);
    })
})