const express=require("express")
const router=express.Router()
const User=require("../models/user.js")
const flash=require("connect-flash")
const { route } = require("./listing.js")
const passport = require("passport")
const {savedRedirectUrl}=require("../middleware.js")
const UserController=require("../Controllers/users.js")

router.get("/signup",UserController.renderSignup)

router.post("/signup",UserController.signup)


// Login
router.get("/login",UserController.renderLogin)


router.post("/login",
    savedRedirectUrl,
    passport.authenticate('local', {
    failureRedirect: "/login",
    failureFlash: true
    }),
    UserController.login)

router.get("/logout",UserController.logout)

module.exports=router