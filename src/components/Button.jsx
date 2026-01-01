import React from 'react'
import "./Button.css"
const Button = (props) => {
  return (
    <div className ="Button_container">
        <button  className={props.isoutline ? "secondary_btn" : "primary_btn"}> {props.icon} {props.text}</button>
    </div>
  )
}
 
export default Button