const Wallet = require("../models/wallet");

class walletRepo { 
    async createWallet(userid) { 
        return await Wallet.create({userid , balance : 0 })
    }
    async findWalletById(userid){
        return await Wallet.findOne({userid});
    }
    async findAndUpdate(walletId,newBalance){
        return await Wallet.findByIdAndUpdate(walletId,
            {balance : newBalance},
            { returnDocument: 'after', runValidators: true }
        )
    }
};

module.exports = new walletRepo()