const transRepo = require("../repostory/tansRepo");
const walletRepo = require("../repostory/walletRepo");
const userRepo = require("../repostory/userRepo")

class transService {
    async deposit(userid,amount){
        if(amount <= 0 ){
            throw new Error("Deposit must be more Than 0 ")
        };
        const wallet = await walletRepo.findWalletById(userid);
        if(!wallet){throw new Error("No Wallet Found.. ")};

        const newBalance =  wallet.balance + Number(amount)
        const updatedBalance = await walletRepo.findAndUpdate(wallet._id , newBalance)

        await transRepo.createTrans({
            walletId : wallet._id,
            types : "deposit",
            amount : amount ,
            description : "Wallet Deposit"
        })
        return updatedBalance
    }

    async transfer(senderid,resiverEmail,amount){
        if(amount <= 0 ){throw new Error("amount Must Be More Than 0 ")};

        const senderWallet = await walletRepo.findWalletById(senderid);
        if(!senderWallet){throw new Error ("No Wallet Found...")};

        if(senderWallet.balance < amount){throw new Error ("No Enough Balance..")};

        const resiverUser = await userRepo.findByEmail(resiverEmail);
        if(!resiverUser){throw new Error("No Resiver Found ...")};

        const resiverWallet = await walletRepo.findWalletById(resiverUser._id);
        if(!resiverWallet){throw new Error("Resiver Has No Wallet..")};

        const newSenderBalance = senderWallet.balance - Number(amount);
        const newResiverBalance  = resiverWallet.balance + Number(amount);

        await walletRepo.findAndUpdate(senderWallet._id , newSenderBalance);
        await walletRepo.findAndUpdate(resiverWallet._id ,newResiverBalance);

        await transRepo.createTrans({
            walletId : senderWallet._id,
            types : "transfer",
            amount : amount ,
            description  : `Trans To ${resiverUser.username}`,
            resiverWalletId : resiverWallet._id
        });

        return {message : "Transaction Done " , amount }

    }
    async getBalance(userid){
        const wallet = await walletRepo.findWalletById(userid);
        if(!wallet){throw new Error("No Wallet Fount ")};
        return wallet.balance 
    }
}

module.exports = new transService()