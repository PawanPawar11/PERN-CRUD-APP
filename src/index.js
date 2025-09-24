import express from "express";
import cors from "cors";
import dotenv from "dotenv";
import router from "./routes/userRoute.js";
import createUsersTable from "./data/createUsersTable.js";

const app = express();
dotenv.config();

const PORT = process.env.PORT || 3001;

// middleware
app.use(express.json());
app.use(cors());
createUsersTable();

// routes
app.use("/api", router);

app.listen(PORT, () => {
  console.log(`The app is running on PORT: ${PORT}`);
});
