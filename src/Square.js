import React from 'react'

const Square = ({colorName,Hexvalue,IssetDark}) => {
  return (
    <section className='Square'
    style={{backgroundColor:colorName,color:IssetDark?'#fff':'#000'}}>
      <p>{colorName?colorName:"Empty value"}</p>
      <p>{Hexvalue?Hexvalue:null}</p>

      

    </section>
  )
}

export default Square