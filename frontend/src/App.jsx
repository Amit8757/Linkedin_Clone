import { Routes, Route, Navigate } from "react-router-dom";
import { useEffect } from "react";
import { useDispatch, useSelector } from "react-redux";
import { checkAuth } from "./store/authSlice";
import { Toaster } from "react-hot-toast";

import Layout from "./components/layout/Layout";
import HomePage from "./pages/HomePage";
import LoginPage from "./pages/auth/LoginPage";
import SignUpPage from "./pages/auth/SignUpPage";
import ProfilePage from "./pages/ProfilePage";
import NetworkPage from "./pages/NetworkPage";
import MessagingPage from "./pages/MessagingPage";
import BlockedUsersPage from "./pages/BlockedUsersPage";
import NotificationsPage from "./pages/NotificationsPage";

function App() {
  const { user, isCheckingAuth } = useSelector((state) => state.auth);
  const dispatch = useDispatch();

  useEffect(() => {
    dispatch(checkAuth());
  }, [dispatch]);

  if (isCheckingAuth) return null; // Or a loading spinner

  return (
    <Layout>
      <Routes>
        <Route path='/' element={user ? <HomePage /> : <Navigate to='/login' />} />
        <Route path='/signup' element={!user ? <SignUpPage /> : <Navigate to='/' />} />
        <Route path='/login' element={!user ? <LoginPage /> : <Navigate to='/' />} />
        <Route path='/profile/:username' element={user ? <ProfilePage /> : <Navigate to='/login' />} />
        <Route path='/network' element={user ? <NetworkPage /> : <Navigate to='/login' />} />
        <Route path='/messaging' element={user ? <MessagingPage /> : <Navigate to='/login' />} />
        <Route path='/blocked-users' element={user ? <BlockedUsersPage /> : <Navigate to='/login' />} />
        <Route path='/notifications' element={user ? <NotificationsPage /> : <Navigate to='/login' />} />
      </Routes>
      <Toaster />
    </Layout>
  );
}

export default App;
