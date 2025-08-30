import React, { useState } from "react";

export default function UseStateExample() {
  const [count, setCount] = useState(2);

  return (
    <div>
      <h2>useState Example</h2>
      <p>Count: {count}</p>
      <button onClick={() => setCount(count *2)}>Increment</button>
    </div>
  );
}
