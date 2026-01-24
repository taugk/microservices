const express = require("express");
const router = express.Router();
const userController = require("../controllers/userController");

// Path ini relatif terhadap "/users" yang di-mount di app.js
router.get("/", userController.listUsers); // GET /users
router.post("/", userController.createUser); // POST /users
router.put("/:id", userController.updateUser); // PUT /users/:id
router.delete("/:id", userController.removeUser); // DELETE /users/:id

module.exports = router;
