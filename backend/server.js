const express = require("express");
const dotenv = require("dotenv");
const cors = require("cors");
const http = require("http");
const { Server } = require("socket.io");
const connectDB = require("./config/db");
const seedListings = require("./utils/seedListings");

dotenv.config();

const app = express();
const server = http.createServer(app);

// Robust CORS origin check function (strips trailing slashes to prevent mismatches)
const checkCorsOrigin = (origin, callback) => {
  if (!origin) return callback(null, true);
  
  const configuredUrl = process.env.FRONTEND_URL ? process.env.FRONTEND_URL.trim().replace(/\/$/, "") : null;
  const requestOrigin = origin.trim().replace(/\/$/, "");

  if (!configuredUrl || configuredUrl === "*" || requestOrigin === configuredUrl) {
    return callback(null, true);
  }

  // Automatically allow any vercel deployment origin
  if (requestOrigin.endsWith(".vercel.app")) {
    return callback(null, true);
  }

  callback(null, true);
};

app.use(
  cors({
    origin: checkCorsOrigin,
    credentials: true,
    methods: ["GET", "POST", "PUT", "PATCH", "DELETE", "OPTIONS"],
    allowedHeaders: ["Content-Type", "Authorization"],
  })
);

// Initialize Socket.io Server for Real-Time Event Communication
const io = new Server(server, {
  cors: {
    origin: checkCorsOrigin,
    methods: ["GET", "POST", "PUT", "PATCH", "DELETE"],
    credentials: true,
  },
  transports: ["websocket", "polling"],
});

io.on("connection", (socket) => {
  console.log(`⚡ Real-Time Socket Connected: ${socket.id}`);

  // Join private room (e.g. for booking chat)
  socket.on("join_room", (roomId) => {
    socket.join(roomId);
    console.log(`👤 Socket ${socket.id} joined room: ${roomId}`);
  });

  // Leave room
  socket.on("leave_room", (roomId) => {
    socket.leave(roomId);
    console.log(`👤 Socket ${socket.id} left room: ${roomId}`);
  });

  // Handle live chat message broadcast
  socket.on("send_message", (messageData) => {
    if (messageData && messageData.bookingId) {
      io.to(messageData.bookingId).emit("receive_message", messageData);
    }
  });

  // Handle live booking status updates
  socket.on("update_booking", (bookingData) => {
    if (bookingData && bookingData.bookingId) {
      io.to(bookingData.bookingId).emit("booking_updated", bookingData);
    }
    io.emit("global_booking_update", bookingData);
  });

  socket.on("disconnect", () => {
    console.log(`⚡ Socket Disconnected: ${socket.id}`);
  });
});

app.use(express.json({ limit: "50mb" }));

// Health Check Endpoints (for Render/railway/uptime monitoring)
app.get("/", (req, res) => {
  res.status(200).json({ status: "ok", message: "CampusSwap API Server is running" });
});

app.get("/api/health", (req, res) => {
  res.status(200).json({ status: "healthy", timestamp: new Date().toISOString() });
});

// Routes - Supported on both /api/* and /* for base URL resilience
const authRoutes = require("./routes/authRoutes");
const passwordResetRoutes = require("./routes/passwordResetRoutes");
const listingRoutes = require("./routes/listingRoutes");
const bookingRoutes = require("./routes/bookingRoutes");
const userRoutes = require("./routes/userRoutes");
const messageRoutes = require("./routes/messageRoutes");
const notificationRoutes = require("./routes/notificationRoutes");

app.use("/api/auth", authRoutes);
app.use("/auth", authRoutes);

app.use("/api/auth", passwordResetRoutes);
app.use("/auth", passwordResetRoutes);

app.use("/api/listings", listingRoutes);
app.use("/listings", listingRoutes);

app.use("/api/bookings", bookingRoutes);
app.use("/bookings", bookingRoutes);

app.use("/api/users", userRoutes);
app.use("/users", userRoutes);

app.use("/api/messages", messageRoutes);
app.use("/messages", messageRoutes);

app.use("/api/notifications", notificationRoutes);
app.use("/notifications", notificationRoutes);

// Fallback Port for Deployment Platforms
const PORT = process.env.PORT || 5000;

server.listen(PORT, () => {
  console.log(`🚀 Server & Socket.io running on port ${PORT}`);
  connectDB().then(async () => {
    try {
      await seedListings();
    } catch (err) {
      console.error("⚠️ Seeding notice:", err.message);
    }
  }).catch((err) => {
    console.error("⚠️ Database connection notice:", err.message);
  });
});