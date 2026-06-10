// const express = require("express");
// const connectDb = require("./config/Db");
// const UserController = require("./controller/userController")
// const protect =require("./midelware/authmidelware");
// const walletController = require("./controller/walletController")
// const globalErrorHandler = require("./midelware/errorMidelware");

// const app = express();
// app.use(express.json());

// connectDb();
// app.post("/api/wallet/deposit",protect,(req,res,next)=>walletController.deposite);
// app.post("/api/wallet/transfer",protect,(req,res,next)=>walletController.transfer);
// app.get("/api/wallet/getbalance" ,protect,(req,res,next)=>walletController.getBalance)

// app.post('/api/auth/register',UserController.register);
// app.post('/api/auth/login',UserController.login);
// app.get("/",(req,res)=>res.send("Welcome To Vodafone Cash Wallet"));
// app.use(globalErrorHandler);

// module.exports = app
// main.js بعد التعديل
const express = require("express");
const connectDb = require("./config/Db");
const UserController = require("./controller/userController")
const protect = require("./midelware/authmidelware");
const walletController = require("./controller/walletController")
const globalErrorHandler = require("./midelware/errorMidelware");
const validate = require("./midelware/validateMidelware");
const { depositSchema, transferSchema } = require("./util/walletValidation");


const app = express();
app.use(express.json());

connectDb();


// 🔥 التعديل هنا: فتحنا الأقواس ومررنا البارامترات عشان الدالة تتنفذ 
app.post("/api/wallet/deposit", protect, validate(depositSchema), (req, res, next) => walletController.deposite(req, res, next));

app.post("/api/wallet/transfer", protect,validate(depositSchema), (req, res, next) => walletController.transfer(req, res, next));
app.get("/api/wallet/getbalance", protect, (req, res, next) => walletController.getBalance(req, res, next));
app.get("/api/wallet/gettrans",protect,(req, res, next) => walletController.getTranscationData(req, res, next))

app.post('/api/auth/register', UserController.register);
app.post('/api/auth/login', UserController.login);
app.get("/", (req, res) => res.send("Welcome To Vodafone Cash Wallet"));

// المستشفى المركزي مستعد في نهاية الخط
app.use(globalErrorHandler);

module.exports = app;