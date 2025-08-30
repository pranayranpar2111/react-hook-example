import React from "react";

export default function TemplateLiteralsExample() {
  const product = "Laptop";
  const price = 10000;

  // Template Literal
  const message = `The product ${product} costs ₹${price}.`;

  return (
    <div>
      <h2>Template Literals Example</h2>
      <p>{message}</p>
    </div>
  );
}
