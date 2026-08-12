// import axios from "./util/axios.customize.js"
// import { useEffect } from "react"
import { Route, Routes } from "react-router-dom"
import LoginForm from "../src/Component/Login/LoginForm.jsx"
import RegisterForm from "./Component/Register/RegisterForm.jsx"
import Home from "./Component/Home/Home.jsx"
import Pending from "./Component/Pending/Pending.jsx"
import ProtectedRoute from "./Component/ProtectedRoute.jsx"
import AdminApprovalPage from "./Component/AdminPage/AdminAuthorization.jsx"
import MenuPage from "./Component/MenuPage/MenuPage.jsx"
import CartPage from "./Component/CartPage/CartPage.jsx"
import OrderHistory from "./Component/OrderHistory/OrderHistory.jsx"
import StaffOrderPage from "./Component/StaffOrderPage/StaffOrderPage.jsx"
import Layout from "./Component/Layout/Layout.jsx"
import RevenuePage from "./Component/RevenuePage/RevenuePage.jsx"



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
            <Layout>
              <AdminApprovalPage/>
            </Layout>
          </ProtectedRoute>
        }
      />
      <Route
        path="/menu"
        element={
          <ProtectedRoute allowedRoles={['customer']}>
            <MenuPage/>
          </ProtectedRoute>
        }
      />
      <Route
        path="/admin/menu"
        element={
          <ProtectedRoute allowedRoles={['admin']}>
            <MenuPage/>
          </ProtectedRoute>
        }
      />
      <Route
        path="/staff/menu"
        element={
          <ProtectedRoute allowedRoles={['staff']}>
            <MenuPage/>
          </ProtectedRoute>
        }
      />
      <Route
        path="/cart"
        element={
          <ProtectedRoute allowedRoles={['customer']}>
            <Layout>
              <CartPage/>
            </Layout>
          </ProtectedRoute>
        }
      />
      <Route
        path="/orders/history"
        element={
          <ProtectedRoute allowedRoles={['customer']}>
            <Layout>
              <OrderHistory/>
            </Layout>
          </ProtectedRoute>
        }
      />
      <Route
        path="/staff/orders"
        element={
          <ProtectedRoute allowedRoles={['staff']}>
            <Layout>
              <StaffOrderPage/>
            </Layout>
          </ProtectedRoute>
        }
      />
      <Route
        path="/admin/revenue"
        element={
          <ProtectedRoute allowedRoles={['admin']}>
            <Layout>
              <RevenuePage/>
            </Layout>
          </ProtectedRoute>
        }
      />
    </Routes>
    </>
  )
}

export default App
