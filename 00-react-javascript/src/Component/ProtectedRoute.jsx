import { Navigate } from "react-router-dom";
import { jwtDecode } from "jwt-decode";

const ProtectedRoute =  ({children, allowedRoles}) => {
    const token = localStorage.getItem('access_token')
    console.log('token:', token)           // có token không
    console.log('allowedRoles:', allowedRoles)
    if(!token) {
        return <Navigate to='/login' replace/>
    }
    const decode = jwtDecode(token)
     console.log('decoded role:', decode.role)  // role là gì
    console.log('includes:', allowedRoles.includes(decode.role))
    if(!allowedRoles.includes(decode.role)) return <Navigate to='/' replace/>
    
    return children;
}

export default ProtectedRoute