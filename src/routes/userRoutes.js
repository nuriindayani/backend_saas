import express from "express";

import authMiddleware from "../middleware/authMiddleware.js";

import {
  getUsers,
  getUserById,
  createUser,
  updateUser,
  deleteUser,
} from "../controllers/userController.js";

const router = express.Router();

//
// PROTECTED ROUTES
//

// GET ALL USERS
router.get(
  "/",
  authMiddleware,
  getUsers
);

// GET USER BY ID
router.get(
  "/:id",
  authMiddleware,
  getUserById
);

// CREATE USER
router.post(
  "/",
  authMiddleware,
  createUser
);

// UPDATE USER
router.put(
  "/:id",
  authMiddleware,
  updateUser
);

// DELETE USER
router.delete(
  "/:id",
  authMiddleware,
  deleteUser
);

export default router;