import React from 'react'
import { useState } from 'react'

const Operator = (props) => {
  const [count, setCount] = useState(0);

    return (
        <div>
            <h2>Marks = {count}</h2>
                  <button onClick={() => setCount(count+1)}> Plus  </button>
                  <button onClick={() => setCount(count-1)}> Minus </button>
                  <button onClick={() => setCount(count**count)}> Exponent</button>
                  <button onClick={() => setCount(count**(1/count)  )}> Root </button>
        </div>    
    
  )
}

export default Operator