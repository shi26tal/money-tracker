import { Navigate, Outlet } from "react-router-dom"
import { useAuth } from "../context/AuthContext"


const ProtectedRoute = () => {
    const {user,loading} = useAuth()
    if (loading) {
        return <div>Loading...</div>
    }
    // replace? It replaces the current history entry, so clicking the browser's Back button won't take the user back to the protected dashboard route.
    if(!user){
        return <Navigate to="/login" replace />
    }
  return (
    <>
    <Outlet />
    </>
  )
}

export default ProtectedRoute