const User =require("../models/users");

class userRepo {
    async findByEmail(email){
        return await User.findOne({email})
    };
    async findById(id){
        return await User.findById(id).select("-password")
    };
    async creatUser(userData){
        return await User.create(userData)
    }
};

module.exports = new userRepo();
