
"use strict";

var container = null;
var keypad = null;
var operatorKeypad = null;
var display = null;
var entry = 0;

var displayText = '';
var currentInputText = '';

var number1_text = '';
var number2_text = '';
var number1_num = 0;
var number2_num = 0;
var operator = '';
var equalsSeen = false;

var currentNumber = 1;      // 1 or 2
var computationOver = false;

var answer = 0;



function reset() {
    number1_text = '';
    number2_text = '';
    number1_num = 0;
    number2_num = 0;
    operator = '';
    currentNumber = 1;
    displayText = '';
    currentInputText = '';
    computationOver = false;
    updateDisplay();
}

/*
   Press a number button:
    Is computation over?
        If so, reset counters and display, and reset computation over indicator
    Append number to the current number

    Press an operator button (not equals):
        Is has an operator button already been pressed?
            If so, has a number already been pressed?
                If so, perform the preceding operation and store the result
                If not, replace the previously entered operator
        
    Pres the equals:
        Is there a pair of numbers and an operator?
            If so, perform the operation, display the answer, and indicate computation is over
    
    Update display unless nothing has changed.
*/


function operate(){
    switch (operator) {
        case '+':
            var answer_num = number1_num + number2_num;
            displayText = String(answer_num);
            number1_num = answer_num;
            number1_text = String(answer_num);
            number2_text = '';
            number2_num = 0;
            currentNumber = 1; 
            updateDisplay();
            break;
        case '-':
            var answer_num = number1_num - number2_num;
            displayText = String(answer_num);
            number1_num = answer_num;
            number1_text = String(answer);
            number2_text = '';
            number2_num = 0;
            currentNumber = 1; 
            updateDisplay();
            break;
        case 'X':
            var answer = number1_num * number2_num;
            displayText = String(answer_num);
            number1_num = answer;
            number1_text = String(answer);
            number2_text = '';
            number2_num = 0;
            currentNumber = 1; 
            updateDisplay();
            break;
        case '÷':
            var answer_num = number1_num / number2_num;
            displayText = String(answer_num);
            number1_num = answer_num;
            number1_text = String(answer_num);
            number2_text = '';
            number2_num = 0;
            currentNumber = 1; 
            updateDisplay();
            break;
        default:
            console.error(`unexpected error - invalid operator ${operator}`)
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
    result.innerText='';
    var currentInput = document.createElement('p');
    currentInput.id = 'current_input';
    currentInput.innerText='';
;
    tempDisplay.appendChild(result);
    tempDisplay.appendChild(currentInput);

    display = tempDisplay;
}



function updateDisplay() {
    console.log(`number1_text = ${number1_text}`);
    console.log(`operator = ${operator}`);
    console.log(`number2_text = ${number2_text}`);
    document.getElementById('current_input').innerText = currentInputText;
    document.getElementById('result').innerText = displayText;
}

function onButton(e) {
    if (computationOver) 
    {
        reset();
    }
    var id = e.target.id;
    var num_id = Number(id);
    if (!isNaN(num_id)) {
        if (currentNumber == 1) {
            number1_text += id;
            number1_num = Number(number1_text);
        }
        else {
            number2_text = number2_text+id;
            number2_num = Number(number2_text);
        }
        currentInputText += e.target.id;
        updateDisplay();
    }
    
}

function onOperatorButton(e) {
    if (computationOver) 
    {
        return;    // do nothing in this case
    }
    
    var id = e.target.id;
    console.log(`id = ${id}`);
    switch (id) {
        case '+':
            
            if (currentNumber==1){
                operator = id;
                currentNumber = 2;
                console.log(`currentNumber set to 2`);
            }
            else if (currentNumber == 2) {
                operate();
            }
            currentInputText += e.target.id;
            operator = id;
            break;
        case '-':
            if (currentNumber==1){
                operator = id;
                currentNumber = 2;
            }
            else if (currentNumber == 2) {
                operate();
            }
            currentInputText += e.target.id;
            operator = id;
            break;
        case 'X':
            if (currentNumber==1){
                operator = id;
                currentNumber = 2;
            }
            else if (currentNumber == 2) {
                operate();
            }
            currentInputText += e.target.id;
            operator = id;
            break;
        case '÷':
            if (currentNumber==1){
                operator = id;
                currentNumber = 2;
            }
            else if (currentNumber == 2) {
                operate();
            }
            currentInputText += e.target.id;
            operator = id;
            break;
        case '=':
            console.log(id);
            if (currentNumber == 2)
            {   
                operate();
                currentInputText += '=';
                currentInputText += e.target.id;
                computationOver = true;
            }
            // else do nothing
            
            break;
        case 'AC':
            console.log(id);
            reset();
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