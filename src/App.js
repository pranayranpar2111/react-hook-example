import React from "react";
import UseStateExample from "./examples/UseStateExample";
import UseEffectExample from "./examples/UseEffectExample";
import UseContextExample from "./examples/UseContextExample";
import UseRefExample from "./examples/UseRefExample";
import CustomHookExample from "./examples/CustomHookExample";
import ReduxExample from "./examples/ReduxExample";
import LifecycleExample from "./examples/LifecycleExample";
import DestructuringExample from "./examples/DestructuringExample";
import TemplateLiteralsExample from "./examples/TemplateLiteralsExample";
import { AuthProvider } from "./context/AuthContext";
import { Provider } from "react-redux";
import { store } from "./redux/store";
import Card from "./examples/Card";

function App() {
  return (
    <Provider store={store}>
      <AuthProvider>
        <div style={{ padding: "20px", color:"white", backgroundColor:"black" }}>
          <h1>React Hooks & Redux Examples</h1>
          <UseStateExample />
          <UseEffectExample />
          <UseContextExample />
          <UseRefExample />
          <CustomHookExample />
          <ReduxExample />
          <LifecycleExample />
          <DestructuringExample />
          <TemplateLiteralsExample />
          <Card name="User 1" age={23}/>
          <Card name="User 2" age={22}/>
          <Card name="User 3" age={21}/>
        </div>
      </AuthProvider>
    </Provider>
  );
}

export default App;
