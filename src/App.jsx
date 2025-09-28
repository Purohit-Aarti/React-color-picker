import React, { useState } from 'react'
import './app.css';


const App = () => {

  const [backgroundColor, setBackgroundColor] = useState("#ffff");

  const colors = ["#FF0000", "#0000FF", "#008000", "#FFFF00", "#FFA500", "#800080", "#00FFFF", "#FFC0CB", "#808080", "#00FF00"];

  const handleColorChange = (color) => {
    setBackgroundColor(color);
  }

  return (
    <div className='app' style={{backgroundColor}}>
      <h1>Color Picker</h1>
      <div className="color-palette">
        {colors.map((color, idx) => (
         <div className="color-box" key={idx} style={{backgroundColor: color}} onClick={() => handleColorChange(color)} ></div>
        ))}
      </div>

      <div className="custom-color-picker">
        <input type="color" value={backgroundColor} onChange={(e) => handleColorChange(e.target.value)} />
      </div>
    </div>
  )
}

export default App
