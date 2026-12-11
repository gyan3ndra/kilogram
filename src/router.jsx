import { createBrowserRouter } from "react-router-dom";
import App from "./App";
import Home from "./components/Home.jsx"
import Settings from "./components/Settings.jsx"
import Chat from "./components/Chat.jsx"
import Signup from "./components/Signup.jsx";
import Signin from "./components/Signin.jsx";
import ProtectedRoute from "./components/ProtectedRoute.jsx";

const router = createBrowserRouter([
    {
        path: '/',
        element: <App/>,
        children: [
            {
                index: true,
                element: <Home />
            },
            {
                path: 'signup',
                element: <Signup />
            },
            {
                path: 'signin',
                element: <Signin />
            },
            {
                element: <ProtectedRoute />,
                children: [
                    {
                        path: 'chat',
                        element: <Chat />
                    },
                    {
                        path: 's',
                        element: <Settings />
                    },
                ]
            }
        ]
    }
])

export default router