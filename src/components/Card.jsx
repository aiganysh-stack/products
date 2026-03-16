import React from 'react'
import { clothers } from "../data"

const Card = () => {

  return (
    <div>
      {clothers.map((item)=>(
        <div key={item.id}>
        <img src={item.image} alt="" />
        <h1>{item.name}</h1>
        <p>{item.price}</p>
        </div>
      ))}
    </div>
  )
}

export default Card
