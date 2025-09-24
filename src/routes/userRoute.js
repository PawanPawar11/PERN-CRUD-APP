import express from "express";
import {
  createUser,
  deleteUserById,
  getAllUsers,
  getUserById,
  updateUserById,
} from "../controllers/userControllers.js";
import validateUser from "../models/inputValidator.js";

const router = express.Router();

router.get("/users", getAllUsers);
router.get("/users/:id", getUserById);
router.post("/users", validateUser, createUser);
router.put("/users/:id", validateUser, updateUserById);
router.delete("/users/:id", deleteUserById);

export default router;
