import bcrypt from "bcryptjs";

import db from "../config/db.js";

//
// GET ALL USERS
//
export const getUsers = (
  req,
  res
) => {
  db.query(
    "SELECT id, name, email, created_at FROM users",

    (err, result) => {
      if (err) {
        return res.status(500).json({
          message: err.message,
        });
      }

      res.json(result);
    }
  );
};

//
// GET USER BY ID
//
export const getUserById = (
  req,
  res
) => {
  const { id } = req.params;

  db.query(
    "SELECT id, name, email, created_at FROM users WHERE id = ?",
    [id],

    (err, result) => {
      if (err) {
        return res.status(500).json({
          message: err.message,
        });
      }

      if (result.length === 0) {
        return res.status(404).json({
          message: "User not found",
        });
      }

      res.json(result[0]);
    }
  );
};

//
// CREATE USER
//
export const createUser = async (
  req,
  res
) => {
  try {
    const {
      name,
      email,
      password,
    } = req.body;

    // CHECK EXISTING USER
    db.query(
      "SELECT * FROM users WHERE email = ?",
      [email],

      async (err, result) => {
        if (err) {
          return res.status(500).json({
            message: err.message,
          });
        }

        if (result.length > 0) {
          return res.status(400).json({
            message:
              "Email already exists",
          });
        }

        // HASH PASSWORD
        const hashedPassword =
          await bcrypt.hash(password, 10);

        // INSERT USER
        db.query(
          "INSERT INTO users (name, email, password) VALUES (?, ?, ?)",
          [
            name,
            email,
            hashedPassword,
          ],

          (err, result) => {
            if (err) {
              return res.status(500).json({
                message: err.message,
              });
            }

            res.status(201).json({
              message:
                "User created successfully",
            });
          }
        );
      }
    );
  } catch (error) {
    res.status(500).json({
      message: error.message,
    });
  }
};

//
// UPDATE USER
//
export const updateUser = (
  req,
  res
) => {
  const { id } = req.params;

  const {
    name,
    email,
  } = req.body;

  db.query(
    "UPDATE users SET name = ?, email = ? WHERE id = ?",
    [name, email, id],

    (err, result) => {
      if (err) {
        return res.status(500).json({
          message: err.message,
        });
      }

      res.json({
        message:
          "User updated successfully",
      });
    }
  );
};

//
// DELETE USER
//
export const deleteUser = (
  req,
  res
) => {
  const { id } = req.params;

  db.query(
    "DELETE FROM users WHERE id = ?",
    [id],

    (err, result) => {
      if (err) {
        return res.status(500).json({
          message: err.message,
        });
      }

      res.json({
        message:
          "User deleted successfully",
      });
    }
  );
};