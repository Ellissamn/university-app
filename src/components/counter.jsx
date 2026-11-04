
import { useState } from 'react'

function Counter() {
  const [count, setCount] = useState(0)

  function incrementer() {
    setCount(count + 1)
  }

  return (
    <div>
      <h2>Compteur</h2>

      <p>Valeur actuelle : {count}</p>

      <button onClick={incrementer}>
        Incrémenter
      </button>
    </div>
  )
}

export default Counter

