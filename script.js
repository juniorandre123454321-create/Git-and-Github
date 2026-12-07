const button = document.getElementById("changeBg")

//calculator variables

const display = document.getElementById("display")

//topbar buttons
const divide = document.getElementById("divide")
const multiply = document.getElementById("multiply")
const subtract = document.getElementById("subtract")
const add = document.getElementById("add")

//calculator buttons
const clearButton = document.getElementById("clear")
const backspaceButton = document.getElementById("backspace")
const seven = document.getElementById("seven")
const eight = document.getElementById("eight")
const nine = document.getElementById("nine")
const four = document.getElementById("four")
const five = document.getElementById("five")
const six = document.getElementById("six")
const one = document.getElementById("one")
const two = document.getElementById("two")
const three = document.getElementById("three")
const zero = document.getElementById("zero")
const decimal = document.getElementById("decimal")
const equals = document.getElementById("equals")

let stage = 'white'

let currentInput = null
let previousInput = null
let operator = null


button.addEventListener('click', () => {

    if (stage === 'white') {
        document.getElementById("body").style.backgroundColor = 'rgba(70, 71, 71, 0.44)'
        stage = 'black'
    } else {
        document.getElementById("body").style.backgroundColor = 'rgba(240, 255, 254, 0.438)'
        stage = 'white'
    }

})



function clearDisplay() {
    console.log('clear button clicked')
    currentInput = null
    console.log('currentInput:', currentInput)
    previousInput = null
    console.log('previousInput:', previousInput)
    operator = null
    console.log('operator:', operator)
    result = null
    console.log('result:', result)
    display.value = '0'
    console.log('display.value:', display.value)
}

function backspace() {
    console.log('backspace button clicked')
    currentInput = currentInput.slice(0, -1)
    display.value = currentInput || '0'
}

function appendNumber(number) {
    if (currentInput === null) {
        currentInput = ''
    }
    if (number === '.' && currentInput.includes('.')) return
    currentInput += number
    display.value = currentInput
}

function setOperator(op) {
    operator = op
    previousInput = currentInput
    currentInput = null
}


function calculate() {
    if (previousInput === null || currentInput === null) return

    let prev = parseFloat(previousInput)
    let current = parseFloat(currentInput)
    let result

    switch (operator) {
        case '+':
            result = prev + current
            break
        case '-':
            result = prev - current
            break
        case '×':
            result = prev * current
            break
        case '÷':
            result = prev / current
            break
        default:
            return
    }

    
    display.value = result.toString()
    currentInput = result.toString()
    previousInput = null
    operator = null

    return result
    
}

function result() {
    calculate()
    display.value = result.toString()
}

backspaceButton.addEventListener('click', backspace)
clearButton.addEventListener('click', clearDisplay)

// appendNumber event listeners
nine.addEventListener('click', () => appendNumber('9'))
eight.addEventListener('click', () => appendNumber('8'))
seven.addEventListener('click', () => appendNumber('7'))
six.addEventListener('click', () => appendNumber('6'))
five.addEventListener('click', () => appendNumber('5'))
four.addEventListener('click', () => appendNumber('4'))
three.addEventListener('click', () => appendNumber('3'))
two.addEventListener('click', () => appendNumber('2'))
one.addEventListener('click', () => appendNumber('1'))
zero.addEventListener('click', () => appendNumber('0'))
decimal.addEventListener('click', () => appendNumber('.'))

// setOperator event listeners
add.addEventListener('click', () => setOperator('+'))
subtract.addEventListener('click', () => setOperator('-'))
multiply.addEventListener('click', () => setOperator('×'))
divide.addEventListener('click', () => setOperator('÷'))

//equals event listener
equals.addEventListener('click', calculate)