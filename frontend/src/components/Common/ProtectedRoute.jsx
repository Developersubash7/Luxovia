// import React from 'react'
// import { useSelector } from 'react-redux'
// import { Navigate } from 'react-router-dom';

// const ProtectedRoute = (children, role) => {
//     const {user}=useSelector((state)=>state.auth);
//     if(!user || (role && user.role !== role)){
//         return <Navigate to="/login" replace/>
//     }
//   return children;
// }

// export default ProtectedRoute
import React from 'react';
import { useSelector } from 'react-redux';
import { Navigate } from 'react-router-dom';

const ProtectedRoute = ({ children, role }) => {
  const { user } = useSelector((state) => state.auth);

  // not logged in
  if (!user) {
    return <Navigate to="/login" replace />;
  }

  // role-based guard (optional)
  if (role && user.role !== role) {
    return <Navigate to="/unauthorized" replace />; // or wherever
  }

  // valid: render children (React nodes)
  return children;
};

export default ProtectedRoute;
