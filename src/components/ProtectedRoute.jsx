import { useEffect, useState } from "react";
import { Navigate, Outlet } from "react-router-dom";


const ProtectedRoute = () => {
    const [auth, setauth] = useState(null)
    useEffect(() => {
        const checkAuth = async () => {
            try {
                const res = await fetch(`${import.meta.env.VITE_BACKEND_URL}/check-auth`,
                    { credentials: 'include' }
                )

                setauth(res.ok)
            } catch (error) {
                setauth(false)
            }
        }

        checkAuth()

    }, [])
    // console.log(auth)

    if (auth === null) {
        return <p>Loading...</p>
    }
    return auth ? <Outlet /> : <Navigate to='/signin' replace/> 
}


export default ProtectedRoute

