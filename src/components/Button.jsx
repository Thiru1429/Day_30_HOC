import React from 'react'

const Button = ({pass,clicked}) => {
  return (
    <>
    <div>
        <button onClick={clicked}>{pass}</button>
    </div>
    </>
  )
}

export default Button
