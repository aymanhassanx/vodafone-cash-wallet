const mongoose = require("mongoose");

const transactionSchema = new mongoose.Schema ({
    walletId : {
        type : mongoose.Schema.Types.ObjectId,
        ref :"Wallet",
        required : true
    },
    amount : {
        type : String ,
        required : true,
        min : [1,"Lowest Amount is 1EGP"]
    },
    types :{
        type : String ,
        enum : ['deposit', 'withdraw', 'transfer'],
        required : true
    },
    description : {tpye : String},
    resiverWallet : {
        type : mongoose.Schema.Types.ObjectId,
        ref : "Wallet"
    }
},{timestamps : true});

const Trans = mongoose.model("Trans" ,transactionSchema );

module.exports = Trans