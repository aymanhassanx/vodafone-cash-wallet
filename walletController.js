const transService = require("../service/transService");
const catchAsync = require("../util/catchAsync");
const transRepo = require("../repostory/tansRepo");
const walletRepo = require("../repostory/walletRepo")


class walletController { 

     deposite = catchAsync(async(req, res, next) => {
        const userId = req.user.id; 
        const { amount } = req.body; 

        const updatedBalance = await transService.deposit(userId, amount);
        console.log(`Deposit Done With amount ${amount}`);
        
        return res.status(200).json({
            success: true,
            message: 'تم شحن المحفظة بنجاح 💰',
            data: {
                walletId: updatedBalance._id,
                balance: updatedBalance.balance
            }});
     });
    
     transfer = catchAsync(async(req, res, next) => {
        const senderId = req.user.id; 
        const { resiverEmail, amount } = req.body; 
        const result = await transService.transfer(senderId, resiverEmail, amount);

        console.log(`Transaction Done`);
        return res.status(200).json({
            success: true,
            message: 'تمت عملية التحويل بنجاح 💸',
            data: result
        });
     });

     getBalance = catchAsync(async(req, res, next) => {
        const userId = req.user.id; 
        const balance = await transService.getBalance(userId);
        
        return res.status(200).json({
            success: true,
            data: { balance }
        });
     });
     getTranscationData = catchAsync(async(req,res,next)=>{
        const userId = req.user.id;
        const wallet = await walletRepo.findWalletById(userId)
        const page = req.query.page || 1 
        const limit = req.query.limit ||10
        const getData = await transRepo.getTransData(wallet._id,page,limit);

        return res.status(200).json({
            success : true,
            data : getData
        })
     })
}

module.exports = new walletController();