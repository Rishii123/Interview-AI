const authController=require("../controllers/auth.controller")
const authMiddelware=require("../middelwares/auth.middelware")
const {Router}=require('express')
//const express=require("express")

const authRouter=Router()
//const authRouter=express.Router()


authRouter.post("/register",authController.registerUserController)
authRouter.post("/login",authController.loginUserController)
authRouter.get("/logout",authController.logoutUserController)
authRouter.post("/logout",authController.logoutUserController)


//GET ME API-> USER KI DETAIL NIKAL K DEGA DB SE AUR RES M SEND KR DEGA
//access- private
authRouter.get("/get-me",authMiddelware.authUser,authController.getMeController)
module.exports=authRouter