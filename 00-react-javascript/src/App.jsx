// import axios from "./util/axios.customize.js"
// import { useEffect } from "react"
import { Route, Routes } from "react-router-dom"
import LoginForm from "../src/Component/Login/LoginForm.jsx"
import RegisterForm from "./Component/Register/RegisterForm.jsx"
import Home from "./Component/Home/Home.jsx"
import Pending from "./Component/Pending/Pending.jsx"
import ProtectedRoute from "./Component/ProtectedRoute.jsx"
import AdminApprovalPage from "./Component/AdminPage/AdminAuthorization.jsx"



function App() {

  return (
    <>
    <Routes>
      <Route path="/" element={<Home/>}/>
      <Route path="/register" element={<RegisterForm/>}/>
      <Route path="/login" element={<LoginForm/>}/>
      <Route path="/pending" element={<Pending/>}/>
      <Route
        path="/admin/approval"
        element={
          <ProtectedRoute allowedRoles={['admin']}>
            <AdminApprovalPage/>
          </ProtectedRoute>
        }
      />
    </Routes>
    </>
  )
}

export default App
