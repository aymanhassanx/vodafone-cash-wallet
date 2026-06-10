const userRepo = require("../repostory/userRepo")
const bcrypt = require("bcrypt");
const jwt = require("jsonwebtoken")
const walletRepo = require("../repostory/walletRepo")

class userService{

    async register(username,email,password){
        const isExist = await userRepo.findByEmail(email);
        if(isExist){
            throw new Error("User Is Already Exist.Try To Loging")
        }
        const hashedPassword = await bcrypt.hash(password,10);

        const newUser = await userRepo.creatUser({
            username,
            email,
            password : hashedPassword
        });
        await walletRepo.createWallet(newUser._id)
        return newUser

    }
    async login(email,password){
        const user = await userRepo.findByEmail(email);
        if(!user){
            throw new Error("User Not Found ==> Register New Account")
        }
        const isMatch = await bcrypt.compare(password,user.password);
        if(!isMatch){
            throw new Error ("password Or Email incorrect Try Again")
        };
        const token = await jwt.sign({userId : user._id},process.env.JWT_SECRET,{expiresIn : "1d"});

        return {User : {id :user.id , username : user.username , email : user.email} , token}
    }
};

module.exports = new userService()