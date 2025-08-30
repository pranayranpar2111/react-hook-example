import React, { useContext } from "react";
import { AuthContext } from "../context/AuthContext";

export default function UseContextExample() {
  const { user, login, logout } = useContext(AuthContext);

  return (
    <div>
      <h2>useContext Example</h2>
      {user ? (
        <>
          <p>Welcome, {user}</p>
          <button onClick={logout}>Logout</button>
        </>
      ) : (
        <button onClick={() => login("Pranay")}>Login</button>
      )}
    </div>
  );
}
