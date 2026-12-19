
const usermodel = require("../models/user.model");
const jwt = require("jsonwebtoken");
const bcrypt = require("bcrypt");

console.log("Imported model:", usermodel);
console.log("findOne type:", typeof usermodel.findOne);

async function registeruser(req, res) {
    try {
        const { username, email, password,role } = req.body;

        // 1. Check whether user already exists
        const isUserAlreadyExist = await usermodel.findOne({
            $or: [{ username }, { email }]
        });

        if (isUserAlreadyExist) {
            return res.status(409).json({
                message: "User already exists"
            });
        }

        // 2. Hash password
        const hash = await bcrypt.hash(password, 10);

        // 3. Create user in database
        const user = await usermodel.create({
            username,
            email,
            password: hash,
              role: role === "artist" ? "artist" : "user"
        });

        // 4. Generate JWT token
        const token = jwt.sign(
            {
                id: user._id,
                role: user.role
            },
            process.env.JWT_SECRET,
            { expiresIn: "1d" }
        );

        // 5. Store token in cookie
        res.cookie("token", token, {
            httpOnly: true,
            secure: process.env.NODE_ENV === "production",
            sameSite: "lax"
        });

        // 6. Send response
        return res.status(201).json({
            message: "User registered successfully",
            user: {
                id: user._id,
                username: user.username,
                email: user.email,
                role: user.role
            }
        });

    } catch (error) {
        console.error("Registration error:", error);

        return res.status(500).json({
            message: "Internal server error"
        });
    }
}


async function loginuser(req,res){

    const{username,email,password} = req.body;


    const user = await usermodel.findOne({
       $or : [
       
        {username},
        {email}

       ]
    })

    if(!user){
        return res.status(401).json({message : "invalid credentials"})
    }
    

    const isPasswordValid = await bcrypt.compare(password,user.password)


    if(!isPasswordValid) {
        return res.status(401).json({message : "invalid credentials"})
    }

    const token = jwt.sign({
        id : user._id,
        role : user.role,

    }, process.env.JWT_SECRET)

    res.cookie("token",token)

    res.status(200).json({
        message : "user logged in successfully",
        user :{
            id : user._id,
            username : user.username,
            email : user.email,
            role : user.role,
        }
    })
    
}


async function logoutUser(req,res){
    res.clearCookie("token")

res.status(200).json({message : "logout successfully"})
    
}



module.exports = { registeruser, loginuser,logoutUser};
