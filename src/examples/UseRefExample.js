import React, { useRef } from "react";

export default function UseRefExample() {
  const inputRef = useRef();

  console.log("inputRef", inputRef.current);
  
  const handleFocus = () => {
    inputRef.current.focus();
  };

  return (
    <div>
      <h2>useRef Example</h2>
      <input ref={inputRef} type="text" placeholder="Type something..." />
      <button onClick={handleFocus}>Focus Input</button>
    </div>
  );
}
