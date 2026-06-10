const globalErrorHandler = (err,req,res,next)=>{
    err.statusCode = err.statusCode || 500 ,
    err.status = err.status || "error";

console.error("🔴 [Global Error Handler] لقط إيرور هنا:");
console.error(err.stack); // هيطبع لك السطر والملف اللي ضرب بالملي في التيرمنال عندك عشان الصيانة

return res.status(err.statusCode || 400).json({
    success : false , 
    error : err.message || "We Have Error In Server please Wait"
})
}


module.exports = globalErrorHandler;