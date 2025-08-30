import React from "react";

export default function DestructuringExample() {
  const user = { name: "User test", age: 23, role: "Web Developer" };

  // Object Destructuring
  const { name, age } = user;

  console.log("user", user);
  
  // Array Destructuring
  const fruits = ["Apple", "Mango", "Banana"];
  const [first, second] = fruits;

  return (
    <div>
      <h2>Destructuring Example</h2>
      <p>User: {name}, Age: {age}</p>
      <p>Fruits: {first}, {second}</p>
    </div>
  );
}
