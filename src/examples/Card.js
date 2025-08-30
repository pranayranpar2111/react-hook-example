import React, { useEffect } from 'react'
import Data from './Data'

function Card({name, age}) {
    
  return (
    <>
    <div style={{ padding: "20px", color:"black", backgroundColor:"white", margin:"20px" }}>{name}</div>
    <Data name={name} />
    </>
  )
}

export default Card

