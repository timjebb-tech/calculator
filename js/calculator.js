


var container = null;
var keypad = null;
var operatorKeypad = null;
var calculationResult = 0;
var calculationProgress = 0;
var entry = 0;
var displayText = '';

var number1 = '';
var number2 = '';
var operator = '';

var currentNumber = 1;





function operate(num1, num2, operator){
    if (currentNumber == 2){
        switch (operator) {
            case '+':
                var answer = num1+num2;
                displayText = answer;
                updateDisplay();
                break;
            case '-':
                var answer = num1-num2;
                displayText = answer;;
                updateDisplay();
                break;
            case 'x':
                var answer = num1*num2;
                displayText = answer;;
                updateDisplay();
                break;
            case '÷':
                var answer = num1/num2;
                displayText = answer;
                updateDisplay();
                break;
            default:
                console.error('unexpected error - invalid operator')
        }
    }

}

function createContainer() {
    container = document.createElement("div");
    container.style.width="600px";
    container.style.height="700px";
    container.style.background = '#81dee3';
    container.style.borderRadius='25px';
    container.style.position='relative';
    container.style.justifyContent='center';
    container.style.alignItems="center";
    console.log('created container');
}

function addDisplay() {
    var tempDisplay = document.createElement("div"); 
    tempDisplay.style.display="flex";
    tempDisplay.style.flexDirection='column';
    tempDisplay.style.width="90%";
    tempDisplay.style.height="15%";
    tempDisplay.style.top='5%';
    tempDisplay.style.left='4%';
    tempDisplay.style.background = '#deeaed';
    tempDisplay.style.position='absolute';
    tempDisplay.style.borderRadius='5px';
    tempDisplay.style.alignItems="center";
    tempDisplay.style.justifyContent="flex-end";
    tempDisplay.style.alignItems="flex-end";
    tempDisplay.style.textAlign='end';
    tempDisplay.style.padding='1%';
    tempDisplay.style.fontSize="20px";
    var result = document.createElement('p');
    result.id='result';
    result.innerText=calculationResult;
    var currentInput = document.createElement('p');
    currentInput.id = 'current_input';
    currentInput.innerText=calculationProgress;
;
    tempDisplay.appendChild(result);
    tempDisplay.appendChild(currentInput);

    display = tempDisplay;
}

// function addEntryArea() {
//     var tempEntry = document.createElement("input"); 
//     tempEntry.style.display="flex";
//     tempEntry.style.width="60%";
//     tempEntry.style.height="8%";
//     tempEntry.style.top='25%';
//     tempEntry.style.right='4%';
//     tempEntry.style.background = '#deeaed';
//     tempEntry.style.position='absolute';
//     tempEntry.style.borderRadius='5px';
//     tempEntry.value=entry.toString();
//     tempEntry.style.alignItems="center";
//     tempEntry.style.justifyContent="flex-end";
//     tempEntry.style.textAlign='end';
//     tempEntry.style.padding='1%';
//     tempEntry.style.fontSize="35px";
//     entry = tempEntry;
    
// }

function updateDisplay() {
    if (currentNumber == 1) {
        entry.value=number1.toString();
        console.log(number1);
    }
    else {
        entry.value=number2.toString();
        console.log(number2);
    }
    document.getElementById('current_input').innerText = number1 + operator + number2;
    document.getElementById('result').innerText = displayText;
}

function onButton(e) {
    id = Number(e.target.id);
    if (!isNaN(id)) {
        console.log(id);
        if (currentNumber == 1) {
            number1 += id;
            console.log(number1);
        }
        else {
            number2 += id;
            console.log(number2);
        }
    }
    updateDisplay()
}

function onOperatorButton(e) {
    id = e.target.id;
    switch (id) {
        case '+':
            if (currentNumber==1){
                operator = id;
                currentNumber = 2;
            }
            console.log(id);
            break;
        case '-':
            if (currentNumber==1){
                operator = id;
                currentNumber = 2;
            }
            operator = id;
            console.log(id);
            break;
        case 'X':
            if (currentNumber==1){
                operator = id;
                currentNumber = 2;
            }
            operator = id;
            console.log(id);
            break;
        case '÷':
            if (currentNumber==1){
                operator = id;
                currentNumber = 2;
            }
            operator = id;
            console.log(id);
            break;
        case '=':
            console.log(id);
            operate(number1, number2, operator)
            break;
        case 'AC':
            console.log(id);
            break;
        default:
            console.log('logic error');
            break;
    }
}

function createButton(text) {

  var button = document.createElement('button');
  button.innerText = text;
  button.style.width="29%";
  button.style.height="18%";
  button.style.borderRadius='5px';
  button.style.margin = '2%';
  button.id=text;
  button.onclick = onButton;
  return button;
}

function createOperatorButton(text) {

  var button = document.createElement('button');
  button.innerText = text;
  button.style.width="90%";
  button.style.height="15%";
  button.style.borderRadius='5px';
  button.style.marginTop = '10%';
  button.style.marginBottom = '10%';
  button.id=text;
  button.onclick = onOperatorButton;
  return button;
}



function addKeypadButtons() {
    for (var i = 1; i <=9; i++) {
        button = createButton(`${i}`);
        keypad.appendChild(button);
    }
    var button = createButton('+/=');
    keypad.appendChild(button);
    button = createButton('0');
    keypad.appendChild(button);
    button = createButton('.');
    keypad.appendChild(button);
}

function addOperatorKeypadButtons() {
   var button = createOperatorButton('AC');
    operatorKeypad.appendChild(button);
    var button = createOperatorButton('+');
    operatorKeypad.appendChild(button);
    button = createOperatorButton('-');
    operatorKeypad.appendChild(button);
    button = createOperatorButton('X');
    operatorKeypad.appendChild(button);
    button = createOperatorButton('÷');
    operatorKeypad.appendChild(button);
    button = createOperatorButton('=');
    operatorKeypad.appendChild(button);
}

function addOperatorKeypad(){
    var tempKeypad = document.createElement("div"); 
    tempKeypad.style.display="flex";
    tempKeypad.style.flexDirection='column';
    tempKeypad.style.justifyContent="space-around";
    tempKeypad.style.alignItems="center";
    tempKeypad.style.width="10%";
    tempKeypad.style.height="30%";
    tempKeypad.style.borderRadius='5px';
    tempKeypad.style.borderWidth='1px';
    tempKeypad.style.borderStyle = 'dotted';
    tempKeypad.style.position='absolute';
    tempKeypad.style.bottom='5%';
    tempKeypad.style.right='10%';
    operatorKeypad = tempKeypad;
    addOperatorKeypadButtons();
    console.log('created tempKeypad');
}

function addKeypad() {
    var tempKeypad = document.createElement("div"); 
    tempKeypad.style.display="flex-wrap";
    tempKeypad.style.justifyContent="space-between";
    tempKeypad.style.alignItems="center";
    tempKeypad.style.width="50%";
    tempKeypad.style.height="30%";
    tempKeypad.style.borderRadius='5px';
    tempKeypad.style.borderWidth='1px';
    tempKeypad.style.borderStyle = 'dotted';
    tempKeypad.style.position='absolute';
    tempKeypad.style.bottom='5%';
    tempKeypad.style.left='10%';
    keypad=tempKeypad;
    addKeypadButtons();
    console.log('created tempKeypad');
    
}




function createCalculator() {
    createContainer();
    addDisplay();
    // addEntryArea();
    addKeypad();
    addOperatorKeypad();
}




createCalculator();

document.body.appendChild(container);
container.appendChild(display);
container.appendChild(keypad);
container.appendChild(operatorKeypad);