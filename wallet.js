const { number } = require("joi");
const mongoose = require("mongoose");


const WalletSchema = new mongoose.Schema ({
    balance : {
        type : Number ,
        required : true ,
        defult : 0,
        min  : [0,"Can't Be Negative Balance"]
    },
    userid :{
        type : mongoose.Schema.Types.ObjectId,
        ref : "User",
        required : true,
        unique : true
    }
},{timestamps : true})

const Wallet = mongoose.model("Wallet",WalletSchema);

module.exports = Wallet