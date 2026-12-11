const mongoose=require("mongoose");
const { connect } = require("../app");


async function connectToDB(){
    try{await mongoose.connect(process.env.MONGO_URI);
    console.log("CONNECTED TO DATABASE")}
    catch(err){
        console.log(err);
    }
}


module.exports=connectToDB;