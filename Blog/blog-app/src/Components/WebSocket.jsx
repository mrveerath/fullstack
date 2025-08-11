import React, { createContext, useEffect, useRef, useState, useCallback } from "react";
import toast from "react-hot-toast";
import { setCookie } from "../Utilities/utils";

export const WebSocketContext = createContext(null);

const WebSocketProvider = ({ children, url }) => {
  const socketRef = useRef(null);
  const [isConnected, setIsConnected] = useState(false);
  const [isAccessTokenExpired, setIsAccessTokenExpired] = useState(false);
  const [isRefreshTokenExpired, setIsRefreshTokenExpired] = useState(false);
  const [notification, setNotification] = useState([]);

  useEffect(() => {
    let retryInterval = 1000;

    const connectWebSocket = () => {
      socketRef.current = new WebSocket(url);

      socketRef.current.onopen = () => {
        setIsConnected(true);
        retryInterval = 1000;
      };

      socketRef.current.onmessage = (event) => {
        try {

          const data = JSON.parse(event.data);
          console.log(data)
          switch (data.messageType) {
            case "accessTokenError":
              setIsAccessTokenExpired(true);
              toast.error("Access token expired. Please refresh your token.");
              break;
            case "refreshTokenError":
              setIsRefreshTokenExpired(true);
              toast.error("Refresh token expired. Please log in again.");
              break;
            case "refreshTokenSuccess":
              setCookie("accessToken", data.accessToken, 1);
              setIsRefreshTokenExpired(false);
              setIsAccessTokenExpired(false);
              toast.success("Access token refreshed successfully.");
              break;
            case "notification":
              setNotification((prev) => [...prev, data.data]);
              toast.success(`New notification: ${data.notification || "Notification received"}`);
              break;
            case "Sucessfully Connected":
              setNotification( [ data.notifications]);
              break;
            case "marksuccessMarkReadNotification":
              setNotification((prev) => prev.map((item) => item._id === data.notificationId ? { ...item, status: "read" } : item));
            default:
              console.warn("Unknown message type:", data.messageType);
          }
        } catch (error) {
          console.error("Error parsing WebSocket message:", error);
        }
      };

      socketRef.current.onclose = () => {
        setIsConnected(false);
        setTimeout(connectWebSocket, retryInterval);
        retryInterval = Math.min(retryInterval * 2, 30000);
      };

      socketRef.current.onerror = (error) => {
        console.error("WebSocket error:", error);
        toast.error("WebSocket encountered an error.");
      };
    };

    connectWebSocket();

    return () => {
      if (socketRef.current) {
        socketRef.current.close();
      }
    };
  }, [url]);
  // useEffect(() => {
  //   console.log(notification)
  // },[notification])

  const makeConnection = useCallback((accessToken) => {
    if (socketRef.current?.readyState === WebSocket.OPEN) {
      socketRef.current.send(JSON.stringify({ type: "firstConnection", accessToken }));
    } else {
      console.error("WebSocket is not open. Cannot establish a connection.");
    }
  }, []);

  const refreshAccessToken = useCallback((refreshToken) => {
    if (socketRef.current && socketRef.current.readyState === WebSocket.OPEN) {
      const data = {
        type: "refreshAccessToken",
        refreshToken,
      };
      console.log("Refreshing access token");
      socketRef.current.send(JSON.stringify(data));
    } else {
      toast.error("WebSocket is not open. Cannot refresh token.");
    }
  }, []);

  const closeConnection = useCallback((userId) => {
    if (socketRef.current && socketRef.current.readyState === WebSocket.OPEN) {
      const data = {
        type: "closeConnection",
        userId,
      };
      socketRef.current.send(JSON.stringify(data));
      socketRef.current.close();
      console.log("WebSocket connection closed.");
    } else {
      toast.error("WebSocket is not open. Cannot close connection.");
    }
  }, []);

  const readNotifications = useCallback((notificationId,userId)  =>{
    if (socketRef.current && socketRef.current.readyState === WebSocket.OPEN) {
      const data = {
        type: "readNotification",
        userId,
        notificationId,
      };
      socketRef.current.send(JSON.stringify(data));
    } else {
      toast.error("WebSocket is not open. Cannot read notification.");
    }
  })

  return (
    <WebSocketContext.Provider
      value={{
        socket: socketRef.current,
        isConnected,
        isAccessTokenExpired,
        isRefreshTokenExpired,
        notification,
        makeConnection,
        refreshAccessToken,
        closeConnection,
        readNotifications,
      }}
    >
      {children}
    </WebSocketContext.Provider>
  );
};

export default WebSocketProvider;
