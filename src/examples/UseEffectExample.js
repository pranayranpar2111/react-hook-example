import React, { useState, useEffect } from "react";

export default function UseEffectExample() {
  const [time, setTime] = useState(0);

  useEffect(() => {
 console.log("useEffect called");
  }, [time]);

  return (
    <div>
      <h2>useEffect Example</h2>
      <p>Current Time: {time}</p>
      <button onClick={() => setTime(time + 1)}>Increase</button>
    </div>
  );
}
