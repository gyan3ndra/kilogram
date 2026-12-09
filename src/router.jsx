import { createBrowserRouter } from "react-router-dom";
import App from "./App";
import Home from "./components/Home.jsx"
import Settings from "./components/Settings.jsx"
import Chat from "./components/Chat.jsx"
import Signup from "./components/Signup.jsx";

const router = createBrowserRouter([
    {
        path:'/',
        element:App.jsx,
        children:[
            {
                index:true,
                element:<Home/>
            },
            {
                path:'m',
                element:<Chat/>
            },
            {
                path:'s',
                element:<Settings/>
            },
            {
                path:'signup',
                element:<Signup/>
            }
        ]
    }
])

export default router