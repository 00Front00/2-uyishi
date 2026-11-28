import React from 'react'

function Cards({ism , age , kasb}) {
  return (
    <div>
        <h2>{ism}</h2>
        <h3>{age}</h3>
        <h3>{kasb}</h3>
    </div>
  )
}

export default Cards