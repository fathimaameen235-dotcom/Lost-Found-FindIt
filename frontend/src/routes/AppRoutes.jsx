import { Routes, Route, Navigate } from 'react-router-dom'
import { getUserSession, getAdminSession } from '../assets/store'


// Landing
import LandingPage from '../pages/LandingPage'


// User pages
import Login        from '../pages/Login'
import Register     from '../pages/Register'
import Profile from '../pages/Profile'
import Dashboard    from '../pages/Dashboard'
import ReportLost   from '../pages/ReportLost'
import ReportFound  from '../pages/ReportFound'
import ItemRegistry from '../pages/ItemRegistry'


// Admin pages
import AdminLogin     from '../pages/admin/AdminLogin'
import AdminRegister  from '../pages/admin/AdminRegister'
import AdminDashboard from '../pages/admin/AdminDashboard'
import AdminReport    from '../pages/admin/AdminReport'
import AdminUsers     from '../pages/admin/AdminUsers'
import AdminActivity  from '../pages/admin/AdminActivity'



/* ---------------- Guards ---------------- */


// User protected routes
function UserRoute({children}){

 const user = getUserSession()

 if(!user){
  return <Navigate to="/login" replace />
 }

 return children
}



// Admin protected routes
function AdminRoute({children}){

 const admin = getAdminSession()

 if(!admin){
  return <Navigate to="/admin/login" replace />
 }

 return children
}




// If user already logged in
function GuestOnly({children}){

 const user = getUserSession()

 if(user){
  return <Navigate to="/dashboard" replace />
 }

 return children
}




// If admin already logged in
function AdminGuestOnly({children}){

 const admin = getAdminSession()

 if(admin){
  return <Navigate to="/admin" replace />
 }

 return children
}




export default function AppRoutes(){


return(

<Routes>


{/* ================= PUBLIC ================= */}


<Route 
path="/" 
element={<LandingPage />} 
/>


<Route
path="/login"
element={
<GuestOnly>
<Login/>
</GuestOnly>
}
/>


<Route
path="/register"
element={
<GuestOnly>
<Register/>
</GuestOnly>
}
/>

<Route
  path="/profile"
  element={
    <UserRoute>
      <Profile />
    </UserRoute>
  }
/>




{/* ================= USER ================= */}


<Route
path="/dashboard"
element={
<UserRoute>
<Dashboard/>
</UserRoute>
}
/>



<Route
path="/lost-items"
element={
<UserRoute>
<ReportLost/>
</UserRoute>
}
/>



<Route
path="/found-items"
element={
<UserRoute>
<ReportFound/>
</UserRoute>
}
/>



<Route
path="/item-registry"
element={
<UserRoute>
<ItemRegistry/>
</UserRoute>
}
/>





{/* ================= ADMIN AUTH ================= */}



<Route
path="/admin/login"
element={
<AdminGuestOnly>
<AdminLogin/>
</AdminGuestOnly>
}
/>



<Route
path="/admin/register"
element={
<AdminGuestOnly>
<AdminRegister/>
</AdminGuestOnly>
}
/>






{/* ================= ADMIN PANEL ================= */}



<Route
path="/admin"
element={
<AdminRoute>
<AdminDashboard/>
</AdminRoute>
}
/>



<Route
path="/admin/reports"
element={
<AdminRoute>
<AdminReport/>
</AdminRoute>
}
/>



<Route
path="/admin/users"
element={
<AdminRoute>
<AdminUsers/>
</AdminRoute>
}
/>



<Route
path="/admin/activity"
element={
<AdminRoute>
<AdminActivity/>
</AdminRoute>
}
/>






{/* ================= FALLBACK ================= */}



<Route
path="*"
element={
<Navigate to="/" replace />
}
/>



</Routes>

)

}