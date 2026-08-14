import NavBar from "./Frontend-components/navbar";
import BottonNavBar from "./Frontend-components/bottomnavBar";
import { Outlet } from "react-router-dom";
// import CreateRouterItem from "./Frontend-components/localstorage";
import "./App.css";
import { Toaster } from "react-hot-toast";

function App(){
  return (
    <>
    <NavBar />
    <Toaster/>
   <BottonNavBar />
    <Outlet />
    </>
  )
}

export default App;