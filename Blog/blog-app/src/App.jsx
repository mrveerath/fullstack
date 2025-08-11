import React, { useEffect, useMemo, useContext, useState } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import toast, { Toaster } from 'react-hot-toast';
import { Outlet } from 'react-router-dom';
import Navbar from './Components/Navbar';
import Footer from './Components/Footer';
import Notifications from './Components/Notifications';
import { WebSocketContext } from './Components/WebSocket';
import { getCookieValue } from './Utilities/utils';
import { clearAuthState } from './Redux/UserSlice';

function App() {
  const dispatch = useDispatch();
  const [showNotifications, setShowNotifications] = useState(false);

  const { authentication } = useSelector((state) => state.user);

  const {
    makeConnection,
    isConnected,
    refreshAccessToken,
    isAccessTokenExpired,
    isRefreshTokenExpired,
    notifications
  } = useContext(WebSocketContext);

  const accessToken = useMemo(() => getCookieValue("accessToken"), []);
  const refreshToken = useMemo(() => getCookieValue("refreshToken"), []);
  useEffect(() => {
    if (isConnected && authentication && accessToken) {
      makeConnection(accessToken);
      
    }
    if (isAccessTokenExpired && refreshToken) {
      refreshAccessToken(refreshToken);
      console.log("send");
    }

    if (isRefreshTokenExpired) {
      console.log(isRefreshTokenExpired)
      dispatch(clearAuthState());
      toast.error("Session expired. Please log in again.");
    }
  }, [
    authentication,
    makeConnection,
    isConnected,
    accessToken,
    refreshToken,
    isAccessTokenExpired,
    isRefreshTokenExpired,
    refreshAccessToken,
    dispatch,
    notifications
  ]);

  return (
    <>
      <Toaster position="bottom-right" />
      <Navbar setShowNotifications={setShowNotifications} />
      <Outlet />
      <Footer />
      {showNotifications && (
        <Notifications setShowNotifications={setShowNotifications} />
      )}
    </>
  );
}

export default App;
