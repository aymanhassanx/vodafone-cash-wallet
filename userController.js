const userService = require("../service/userService")

class userController {
    async register(req,res){
        try{
        const {username,email,password} = req.body ;
        const newUser = await userService.register(username,email,password);
        console.log("New User Registered Successfully . ");
        console.log("New Wallet Has Created.")
        return res.status(201).json({
            success : true,
            message : "New User Registered Successfully . ",
            Data : {id :newUser.id , email : newUser.email, username : newUser.username}
        })
        }catch(error){
            console.error("🔴 الـ Register ضرب بسبب: ", error);
            return res.status(400).json({ success: false, error: error.message });
        }
          
    }
    async login(req,res){
        try{
            const {email,password} = req.body;
            const result = await userService.login(email,password)
            console.log(`${result.username} loged In`)
            return res.status(200).json({
                success : true,
                message : `${result.username} Loged In`,
                Data : result
            })
        }catch(error){
            console.error("🔴 الـ login ضرب بسبب: ", error);
        return res.status(400).json({ success: false, error: error.message });
    }
};
}

module.exports = new userController()