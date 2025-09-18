document.addEventListener('DOMContentLoaded', () => {

    const display = document.querySelector('#result');
    const buttons = document.querySelector('.buttons');

    let currentDisplayValue = '0';
    let firstOperand = null;
    let operator = null;
    let waitingForSecondOperand = false;

   
    function updateDisplay() {
        display.value = currentDisplayValue;
    }

   
    updateDisplay();

   
    buttons.addEventListener('click', (event) => {
        const target = event.target; 
        const value = target.dataset.value; 

      
        if (!target.matches('button')) {
            return;
        }

        switch (value) {
            case '+':
            case '-':
            case '*':
            case '/':
                handleOperator(value);
                break;
            case '=':
                handleEquals();
                break;
            case '.':
                inputDecimal(value);
                break;
            case 'C':
                clearCalculator();
                break;
            default:
              
                if (Number.isInteger(parseFloat(value))) {
                    inputDigit(value);
                }
        }

        
        updateDisplay();
    });

    function inputDigit(digit) {
        if (waitingForSecondOperand) {
            currentDisplayValue = digit;
            waitingForSecondOperand = false;
        } else {
          
            currentDisplayValue = currentDisplayValue === '0' ? digit : currentDisplayValue + digit;
        }
    }

    function inputDecimal(dot) {
       
        if (waitingForSecondOperand) {
            currentDisplayValue = '0.';
            waitingForSecondOperand = false;
            return;
        }
        
      
        if (!currentDisplayValue.includes(dot)) {
            currentDisplayValue += dot;
        }
    }

    function handleOperator(nextOperator) {
        const inputValue = parseFloat(currentDisplayValue);

      
        if (operator && !waitingForSecondOperand) {
            const result = performCalculation();
            currentDisplayValue = String(result);
            firstOperand = result;
        } else {
            firstOperand = inputValue;
        }

        waitingForSecondOperand = true;
        operator = nextOperator;
    }

    function handleEquals() {

        if (operator && !waitingForSecondOperand) {
            const result = performCalculation();
            currentDisplayValue = String(result);
           
            firstOperand = null;
            operator = null;
            waitingForSecondOperand = true;
        }
    }
    
    function performCalculation() {
        if (firstOperand === null || operator === null) return parseFloat(currentDisplayValue);
        
        const secondOperand = parseFloat(currentDisplayValue);
        let result = 0;

        switch (operator) {
            case '+':
                result = firstOperand + secondOperand;
                break;
            case '-':
                result = firstOperand - secondOperand;
                break;
            case '*':
                result = firstOperand * secondOperand;
                break;
            case '/':
               
                result = secondOperand === 0 ? 'Error' : firstOperand / secondOperand;
                break;
        }
  
        return typeof result === 'number' ? parseFloat(result.toPrecision(15)) : result;
    }

    function clearCalculator() {
        currentDisplayValue = '0';
        firstOperand = null;
        operator = null;
        waitingForSecondOperand = false;
    }
});