import {
  createUserService,
  deleteUserByIdService,
  getAllUsersService,
  getUserByIdService,
  updateUserByIdService,
} from "../models/userModel.js";

const handleResponse = (res, status, message, data = null) => {
  res.status(status).json({
    status,
    message,
    data,
  });
};

export const getAllUsers = async (req, res, next) => {
  try {
    const user = await getAllUsersService();
    handleResponse(res, 200, "All users fetched successfully!", user);
  } catch (error) {
    next(error);
  }
};

export const createUser = async (req, res, next) => {
  try {
    const { username, email } = req.body;
    const user = await createUserService(username, email);
    handleResponse(res, 201, "User created successfully!", user);
  } catch (error) {
    next(error);
  }
};

export const getUserById = async (req, res, next) => {
  try {
    const user = await getUserByIdService(req.params.id);
    handleResponse(res, 200, "User fetched successfully!", user);
  } catch (error) {
    next(error);
  }
};

export const deleteUserById = async (req, res, next) => {
  try {
    const user = await deleteUserByIdService(req.params.id);
    handleResponse(res, 200, "User deleted successfully!", user);
  } catch (error) {
    next(error);
  }
};

export const updateUserById = async (req, res, next) => {
  try {
    const { username, email } = req.body;
    const user = await updateUserByIdService(req.params.id, username, email);
    handleResponse(res, 200, "User updated successfully!", user);
  } catch (error) {
    next(error);
  }
};
