const express = require('express')

const userRouter = express.Router()

// import userController 
const { createUSER, deleteUser, getSingleUser, getAllUsers, updateUser} = require("../controller/userController")

userRouter.post("/new-user" , createUSER )

userRouter.get("/all-users" , getAllUsers )

userRouter.get("/get-one-user/:id" , getSingleUser)

userRouter.delete("/delete-User/:id" , deleteUser )

userRouter.patch("/update-user/:userId" , updateUser)

module.exports = userRouter