import { useState } from 'react';
import './App.css';
import Input from './Input';
import Square from './Square'; 
function App() {
  const [colorName,setcolorName]=useState('')
  const [Hexvalue,setHexvalue]=useState('')
  const [IssetDark,setIssetDark]=useState(true)
  return (
    <div className="App">
      <header >
        <Square
        colorName={colorName}
        IssetDark={IssetDark}
        Hexvalue={Hexvalue}
        />
        <Input
        colorName={colorName}
        setcolorName={setcolorName}
        setHexvalue={setHexvalue}
        IssetDark={IssetDark}
        setIssetDark={setIssetDark}

        />
        
      </header>
    </div>
  );
}

export default App;
