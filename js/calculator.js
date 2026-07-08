


var container = null;
var keypad = null;
var operatorKeypad = null;
var display = null;
var entry = null;
var displayText = 0;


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
    var tempDisplay = document.createElement("input"); 
    tempDisplay.style.width="90%";
    tempDisplay.style.height="10%";
    tempDisplay.style.top='5%';
    tempDisplay.style.left='4%';
    tempDisplay.style.background = '#deeaed';
    tempDisplay.style.position='absolute';
    tempDisplay.style.borderRadius='5px';
    tempDisplay.innerText=displayText.toString();
    tempDisplay.style.alignItems="center";
    tempDisplay.style.justifyContent="flex-end";
    tempDisplay.style.textAlign='end';
    tempDisplay.style.padding='1%';

    display = tempDisplay;
}

function addEntryArea() {
    var tempEntry = document.createElement("div"); 
    tempEntry.style.display="flex";
    tempEntry.style.width="60%";
    tempEntry.style.height="10%";
    tempEntry.style.top='20%';
    tempEntry.style.right='4%';
    tempEntry.style.background = '#deeaed';
    tempEntry.style.position='absolute';
    tempEntry.style.borderRadius='5px';
    tempEntry.innerText=displayText.toString();
    tempEntry.style.alignItems="center";
    tempEntry.style.justifyContent="flex-end";
    tempEntry.style.textAlign='end';
    tempEntry.style.padding='1%';

    entry = tempEntry;
    
}

function createButton(text) {

  var button = document.createElement('button');
  button.innerText = text;
  button.style.width="29%";
  button.style.height="18%";
  button.style.borderRadius='5px';
  button.style.margin = '2%';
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
   
    var button = createOperatorButton('+');
    operatorKeypad.appendChild(button);
    button = createOperatorButton('-');
    operatorKeypad.appendChild(button);
    button = createOperatorButton('X');
    operatorKeypad.appendChild(button);
    button = createOperatorButton('÷');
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
    addEntryArea();
    addKeypad();
    addOperatorKeypad();
}




createCalculator();

document.body.appendChild(container);
container.appendChild(display);
container.appendChild(entry);
container.appendChild(keypad);
container.appendChild(operatorKeypad);