import { useState, useRef } from 'react';

function NameField() {
    const [enteredName, setEnteredName] = useState('');

    const inputValue = useRef();
   const handleClick = () => {
     setEnteredName(inputValue.current.value);
   }
 
   // const handleClick = (e) => {
   //   setEnteredName(e.target.value);
   // }
   return (
     <>
       <h1>Refs and Portals</h1>
       <p>Your Name: {enteredName ? enteredName : "your name"}</p>
       <input 
       type="text"
       ref={inputValue}
       defaultValue={enteredName}  
       />
       <button onClick={handleClick}>Set Name</button>
     </>
   )
}

export default NameField