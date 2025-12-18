import React from 'react'
import ColorNames from 'colornames';    

const Input = ({colorName,setcolorName,setHexvalue,IssetDark,setIssetDark}) => {
  return (
    <form action="" onSubmit={(e)=>e.preventDefault()}>
        <label htmlFor="inputcolor">Enter a color : </label>
        <input
         type="text"
         id='inputcolor'
         autoFocus
         value={colorName}
         onChange={(e=>{setcolorName(e.target.value);
        setHexvalue(ColorNames(e.target.value))})
            
         }
         />
         <br />
         <button
         type='button'
         onClick={() => setIssetDark(!IssetDark)}
         >Toggle Button</button>
    </form>
  )
}

export default Input