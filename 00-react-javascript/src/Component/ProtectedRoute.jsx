import { Navigate } from "react-router-dom";
import { jwtDecode } from "jwt-decode";

const ProtectedRoute =  ({children, allowedRoles}) => {
    const token = localStorage.getItem('access_token')
    if(!token) {
        return <Navigate to='/login' replace/>
    }
    const decode = jwtDecode(token)
    if(!allowedRoles.includes(decode.role)) return <Navigate to='/' replace/>
    
    return children;
}

export default ProtectedRoute