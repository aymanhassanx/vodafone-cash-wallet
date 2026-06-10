const Trans = require("../models/trans")

class transRepo {
    async createTrans(transData){
        return await Trans.create(transData);
    }
    async getTransData(walletId , option){
        const {page = 1 , limit = 10} = option ;
        const skip = (page -1 ) * limit ;

        const tasks = await Trans.find({walletId})
        .sort({createdAt : -1})
        .skip(skip)
        .limit(limit)

        const totalTran = await Trans.countDocuments({walletId})
        console.log("📦 العمليات اللي الداتابيز رجعتها:", tasks); // السطر ده هيعرفنا هل الداتابيز بترجع داتا فعلاً ولا لأ
        return {
            transaction  : tasks,
            totalPages : Math.ceil(totalTran/limit),
            cuuretntPage : Number(page)
        }
    }
};

module.exports =  new transRepo()