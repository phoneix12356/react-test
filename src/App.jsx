import React from "react";
import Header from "./components/Header";
import SideBar from "./components/SideBar";
import Main from "./components/Main";

const App = () => {
  return (
    <div className="w-screen h-screen bg-blue-400 flex flex-col">
      <Header />
      <Main />
    </div>
  );
};

export default App;
