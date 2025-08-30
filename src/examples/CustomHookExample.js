import React from "react";
import { useLocalStorage } from "../hooks/useLocalStorage";

export default function CustomHookExample() {
  const [name, setName] = useLocalStorage("name", "");

  return (
    <div>
      <h2>Custom Hook Example (useLocalStorage)</h2>
      <input
        value={name}
        onChange={(e) => setName(e.target.value)}
        placeholder="Enter your name"
      />
      <p>Saved in Local Storage: {name}</p>
    </div>
  );
}
