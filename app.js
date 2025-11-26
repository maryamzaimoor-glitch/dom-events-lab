/*-------------------------------- Constants --------------------------------*/

const operations = ['+', '-', '*', '/']

/*-------------------------------- Variables --------------------------------*/

let currentValue = ''
let previousValue = ''
let operator = ''
let operatorButton =''
let display= '0'

/*------------------------ Cached Element References ------------------------*/

const numberButtons = document.querySelectorAll('.number')
const operatorButtons = document.querySelectorAll('.operator')
const equalButton = document.querySelector('.equals')
const clearButton = document.querySelector('.clear')

/*----------------------------- Event Listeners -----------------------------*/

numberButtons.forEach(button => {
    button.addEventListener('click' , handleNumberClick)

})

operatorButtons.forEach(button=> {
    button.addEventListener('click' , handleOperationClick)

})

equalButton.addEventListener('click' , calculate)
clearButton.addEventListener('click' , resetCalculator)

/*-------------------------------- Functions --------------------------------*/

function handleNumberClick(event) {
    const number = event.target.textContent

    if (operator !== '' && display === previousValue) {
        display = number
    }
    else if (display === '0') {
        display = number
    }
    else {
        display += number
    }

    updateDisplay()
}



function handleOperationClick(event) {
    const selectedOperator = event.target.textContent
if (previousValue !== '' && operator !== '') {
        calculate()
    }
    previousValue = display
    operator = selectedOperator
}



function calculate() {
    if (previousValue === '' || operator === '') return

    const prev = parseFloat(previousValue)
    const current = parseFloat(display)

    if (operator === '+') currentValue = prev + current
    if (operator === '-') currentValue = prev - current
    if (operator === '*') currentValue = prev * current
    if (operator === '/') currentValue = prev / current

    display = currentValue.toString()
    updateDisplay()
    previousValue = display
    operator = ''
}

function resetCalculator() {
    currentValue = ''
    previousValue = ''
    operator = ''
    display = '0'
    updateDisplay()
}

function updateDisplay() {
    const displayedElement = document.querySelector('.display')
    console.log(display)
    displayedElement.textContent = display
}

