const express = require("express")
const authcontroller = require("../controllers/auth.controller")



const router = express.Router();


router.post('/register', authcontroller.registeruser)

console.log(authcontroller);
console.log(typeof authcontroller.registeruser);

router.post("/login",authcontroller.loginuser);

router.post("/logout",authcontroller.logoutUser);



module.exports = router;