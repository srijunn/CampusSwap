import { createContext, useContext, useEffect, useState } from "react";
import { io } from "socket.io-client";

const SocketContext = createContext(null);

export const SocketProvider = ({ children }) => {
  const [socket, setSocket] = useState(null);

  useEffect(() => {
    let rawUrl = process.env.REACT_APP_API_URL || "http://localhost:5000";
    let socketUrl = rawUrl.replace(/\/api\/?$/, "");

    console.log("Initializing Socket.io connection to:", socketUrl);

    const newSocket = io(socketUrl, {
      transports: ["websocket", "polling"],
      autoConnect: true,
      reconnectionAttempts: 10,
    });

    newSocket.on("connect", () => {
      console.log("Real-time Socket Connected:", newSocket.id);
    });

    newSocket.on("disconnect", () => {
      console.log("Real-time Socket Disconnected");
    });

    setSocket(newSocket);

    return () => {
      newSocket.disconnect();
    };
  }, []);

  return (
    <SocketContext.Provider value={socket}>
      {children}
    </SocketContext.Provider>
  );
};

export const useSocket = () => {
  return useContext(SocketContext);
};

export default SocketContext;
