const app = require("./main")
const port = process.env.PORT || 5000;




app.listen(port ,()=>{
    console.log("Server Is Running on Port",port)
})