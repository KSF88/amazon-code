//IMPORT FROM PAKAGE
const express = require("express");
const mongoose = require("mongoose")
//IMPORT FROM OTHER FILES

const authRouter = require("./routes/auth");

const DB = 'mongodb+srv://kashan:kashankhattak5201@amazon.3opnoxu.mongodb.net/?appName=amazon';



//INITILIZATION
const PORT = 3000;
const app = express();


//Middleware
app.use(express.json());
app.use(authRouter);

//connection to mongodb

mongoose.connect(DB).then(() => {
    console.log("Connection To MongoDB Successfull");
}).catch((e) => {
    console.log(e);
});


app.listen(PORT, "0.0.0.0", () => {
    console.log(`Connected At Port ${PORT}`);
});