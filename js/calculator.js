
"use strict";

var g_container = null;
var g_keypad = null;
var g_operatorKeypad = null;
var g_display = null;
var g_entry = 0;

var g_displayText = '';
var g_currentInputText = '';

var g_number1_text = '';
var g_number2_text = '';
var g_number1_num = 0;
var g_number2_num = 0;
var g_operator = '';
var g_equalsSeen = false;

var g_currentNumber = 1;      // 1 or 2
var g_computationOver = false;

var g_answer = 0;

var g_dotSeen = false;



function reset() {
    g_number1_text = '';
    g_number2_text = '';
    g_number1_num = 0;
    g_number2_num = 0;
    g_operator = '';
    g_currentNumber = 1;
    g_displayText = '';
    g_currentInputText = '';
    g_computationOver = false;
    g_dotSeen = false;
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
    switch (g_operator) {
        case '+':
            var answer_num = g_number1_num + g_number2_num;
            //var answer_num = Number((g_number1_num + g_number2_num).toFixed(6));
            console.log(`answer_num = ${answer_num}`);
            g_displayText = String(answer_num);
            g_number1_num = answer_num;
            g_number1_text = String(answer_num);
            g_number2_text = '';
            g_number2_num = 0;
            updateDisplay();
            break;
        case '-':
            var answer_num = g_number1_num - g_number2_num;
            g_displayText = String(answer_num);
            g_number1_num = answer_num;
            g_number1_text = String(answer_num);
            g_number2_text = '';
            g_number2_num = 0;
            updateDisplay();
            break;
        case 'x':
            var answer_num = g_number1_num * g_number2_num;
            g_displayText = String(answer_num);
            g_number1_num = answer_num;
            g_number1_text = String(answer_num);
            g_number2_text = '';
            g_number2_num = 0;
            updateDisplay();
            break;
        case '÷':
            var answer_num = g_number1_num / g_number2_num;
            g_displayText = String(answer_num);
            g_number1_num = answer_num;
            g_number1_text = String(answer_num);
            g_number2_text = '';
            g_number2_num = 0;
            updateDisplay();
            break;
        default:
            console.error(`unexpected error - invalid operator ${g_operator}`)
    }
 
    
}


function createContainer() {
    g_container = document.createElement("div");
    g_container.style.width="600px";
    g_container.style.height="700px";
    g_container.style.background = '#81dee3';
    g_container.style.borderRadius='25px';
    g_container.style.position='relative';
    g_container.style.justifyContent='center';
    g_container.style.alignItems="center";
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

    g_display = tempDisplay;
}



function updateDisplay() {
    console.log(`g_number1_text = ${g_number1_text}`);
    console.log(`g_operator = ${g_operator}`);
    console.log(`number2_text = ${g_number2_text}`);
    document.getElementById('current_input').innerText = g_currentInputText;
    document.getElementById('result').innerText = g_displayText;
}

function onButton(e) {
    if (g_computationOver) 
    {
        reset();
    }
    var id = e.target.id;
    var num_id = Number(id);
    if (!isNaN(num_id)) {
        if (g_currentNumber == 1) {
            g_number1_text += id;
            g_number1_num = Number(g_number1_text);
        }
        else {
            g_number2_text = g_number2_text+id;
            g_number2_num = Number(g_number2_text);
        }
        g_currentInputText += e.target.id;
        updateDisplay();
    }
    else if (id == '.') {
        if (!g_dotSeen) {
            console.log('.');
            g_dotSeen = true;
            if (g_currentNumber == 1) {                
                g_number1_text += '.';
                g_currentInputText += '.';
                console.log(`g_number1_text = ${g_number1_text}`);
            }
            else {
                g_number2_text += '.';
                g_currentInputText += '.';
                console.log(`g_number2_text = ${g_number2_text}`);
            }

            updateDisplay();
        }
    }
    
}

function inputConditionalAppendOperator(operator) {
    console.log(`g_currentInputText.length = ${g_currentInputText.length}`);
    if (g_currentInputText.length == 0) {
        console.log(`g_currentInputText.length = ${g_currentInputText.length}`);
        return;
    }
    var lastChar = g_currentInputText.slice(-1);
    var operators = ['+', '-', 'x', '÷'];
    if (operators.includes(lastChar)) {
        console.log('operators.includes(lastChar)');
        g_currentInputText = g_currentInputText.slice(0, -1)+operator;
    }
    else {
        g_currentInputText += operator;
        console.log('not operators.includes(lastChar)');
    }
}

function onOperatorButton(e) {
    var id = e.target.id;
    if (g_computationOver) 
    {
        if (id == 'AC') {
            reset();
        }
        return;    // do nothing else in this case
    }
    
    
    console.log(`id = ${id}`);
    switch (id) {
        case '+':
            if (g_currentNumber==1){
                g_operator = id;
                g_currentNumber = 2;
                g_dotSeen = false;
                console.log(`currentNumber set to 2`);
            }
            else if ((g_currentNumber == 2) && (g_number2_text.length > 0)) {
                operate();
            }
            inputConditionalAppendOperator(e.target.id);
            g_operator = id;
            break;
        case '-':
            if (g_currentNumber==1){
                g_operator = id;
                g_currentNumber = 2;
                g_dotSeen = false;
            }
            else if ((g_currentNumber == 2) && (g_number2_text.length > 0)) {
                operate();
            }
            inputConditionalAppendOperator(e.target.id);
            g_operator = id;
            break;
        case 'x':
            if (g_currentNumber==1){
                g_operator = id;
                g_currentNumber = 2;
                g_dotSeen = false;
            }
            else if ((g_currentNumber == 2) && (g_number2_text.length > 0)) {
                operate();
            }
            inputConditionalAppendOperator(e.target.id);
            g_operator = id;
            break;
        case '÷':
            if (g_currentNumber==1){
                g_operator = id;
                g_currentNumber = 2;
                g_dotSeen = false;
            }
            else if ((g_currentNumber == 2) && (g_number2_text.length > 0)) {
                operate();
            }
            inputConditionalAppendOperator(e.target.id);
            g_operator = id;
            break;
        case '=':
            console.log(id);
            if (g_currentNumber == 2)
            {   
                operate();
                g_currentInputText += e.target.id;
                g_computationOver = true;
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
    updateDisplay();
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
        g_keypad.appendChild(button);
    }
    var button = createButton('del');
    g_keypad.appendChild(button);
    button = createButton('0');
    g_keypad.appendChild(button);
    button = createButton('.');
    g_keypad.appendChild(button);
}

function addOperatorKeypadButtons() {
   var button = createOperatorButton('AC');
    g_operatorKeypad.appendChild(button);
    var button = createOperatorButton('+');
    g_operatorKeypad.appendChild(button);
    button = createOperatorButton('-');
    g_operatorKeypad.appendChild(button);
    button = createOperatorButton('x');
    g_operatorKeypad.appendChild(button);
    button = createOperatorButton('÷');
    g_operatorKeypad.appendChild(button);
    button = createOperatorButton('=');
    g_operatorKeypad.appendChild(button);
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
    g_operatorKeypad = tempKeypad;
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
    g_keypad=tempKeypad;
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

document.body.appendChild(g_container);
g_container.appendChild(g_display);
g_container.appendChild(g_keypad);
g_container.appendChild(g_operatorKeypad);