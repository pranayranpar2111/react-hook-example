import React, { useEffect, useState } from "react";

export default function LifecycleExample() {
  const [count, setCount] = useState(0);

  // Mounting
  useEffect(() => {
    console.log("Component Mounted ✅");

    // Updating
    if (count > 0) {
      console.log("Component Updated 🔄");
    }

    // Unmounting
    return () => {
      console.log("Component Unmounted ❌");
    };
  }, [count]);

  return (
    <div>
      <h2>React Lifecycle Example</h2>
      <p>Open the console to see lifecycle logs</p>
      <p>Count: {count}</p>
      <button onClick={() => setCount(count + 1)}>Increase</button>
    </div>
  );
}
