import express from "express";
import cors from "cors";
import dotenv from "dotenv";
import connectDB from "./db.js";

import authRoutes from "./routes/authRoutes.js";
import projectRoutes from "./routes/projectRoutes.js";
import commentRoutes from "./routes/commentRoutes.js";
import userRoutes from "./routes/userRoutes.js";

import seedData from "./utils/seedData.js";

dotenv.config();

const app = express();

app.use(cors());
app.use(express.json());
app.use("/uploads", express.static("uploads"));

const startServer = async () => {
  await connectDB();
  await seedData();

  app.use("/auth", authRoutes);
  app.use("/projects", projectRoutes);
  app.use("/comments", commentRoutes);
  app.use("/users", userRoutes);

  app.get("/", (req, res) => {
    res.send("API is running");
  });

  const PORT = process.env.PORT || 5000;

  app.listen(PORT, () => {
    console.log(`Server running on port ${PORT}`);
  });
};

startServer();