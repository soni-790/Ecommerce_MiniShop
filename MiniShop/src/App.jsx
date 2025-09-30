import React from "react";
import AppRouter from "./routes/AppRouter";
import Navbar from "./components/Navbar";
import { ToastContainer } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";

const App = () => {
  return (
    <>
      <Navbar />
      <AppRouter />
      <ToastContainer position="bottom-right" autoClose={1500} theme="light" />
    </>
  );
};

export default App;
