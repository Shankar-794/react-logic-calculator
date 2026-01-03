import { useState } from 'react';
import './App.css';
function App(){
  const [current, setCurrent] = useState("");
  const [previous, setPrevious] = useState("");
  const [operation, setOperation] = useState("");
  const calculate = (a,b,op) =>{
    const num1 = parseFloat(a);
    const num2 = parseFloat(b);
    if(isNaN(num1) || isNaN(num2)) return "";
    switch(op){
      case '+': return (num1+num2).toString();
      case '-': return (num1-num2).toString();
      case '/': return (num1/num2).toString();
      case '*': return (num1*num2).toString();
      default:return "";
    }
  };
  // 3. Controller: Handling User Input
  const handleClick = (e) => {
    const value = e.target.innerText;

    // CASE: Clear
    if (value === 'AC') {
      setCurrent('');
      setPrevious('');
      setOperation('');
      return;
    }

    if (value === 'DEL') {
      
      
      if (current === '') {
        
        if (operation !== '') {
          setOperation('');
          setCurrent(previous);
          setPrevious('');
          return;
        }
        
        return;
      }

      
      setCurrent(String(current).slice(0, -1));
      return;
    }

    // CASE: Equals
    if (value === '=') {
      if (!previous || !current || !operation) return setCurrent("Enter a valid expression!");
      const result = calculate(previous, current, operation);
      setCurrent(result);
      setPrevious('');
      setOperation('');
      return;
    }

    // CASE: Operators (+ - * /)
    if (['+', '-', '*', '/'].includes(value)) {
      if (current === '') return; 
      if (previous !== '') {
        
        const result = calculate(previous, current, operation);
        setPrevious(result);
      } else {
        setPrevious(current);
      }
      setCurrent(''); // Clear current for new input
      setOperation(value);
      return;
    }

    // CASE: Numbers & Dot
    if (value === '.') {
      if (current.includes('.')) return; // Prevent double dots
    }
    
    setCurrent(current + value);
  };

  return (
    <div className="calculator-container">
      <div className="output">
        <div className="previous-operand">{previous} {operation}</div>
        <div className="current-operand">{current || "0"}</div>
      </div>
      
      {/* Grid Layout for Buttons */}
      <button className="span-two" onClick={handleClick}>AC</button>
      <button onClick={handleClick}>DEL</button> {/* Optional Challenge */}
      <button onClick={handleClick}>/</button>
      
      <button onClick={handleClick}>1</button>
      <button onClick={handleClick}>2</button>
      <button onClick={handleClick}>3</button>
      <button onClick={handleClick}>*</button>
      
      <button onClick={handleClick}>4</button>
      <button onClick={handleClick}>5</button>
      <button onClick={handleClick}>6</button>
      <button onClick={handleClick}>+</button>
      
      <button onClick={handleClick}>7</button>
      <button onClick={handleClick}>8</button>
      <button onClick={handleClick}>9</button>
      <button onClick={handleClick}>-</button>
      
      <button onClick={handleClick}>.</button>
      <button onClick={handleClick}>0</button>
      <button className="span-two" onClick={handleClick}>=</button>
    </div>
  );
};
export default App;