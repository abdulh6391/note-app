const mongoose=require("mongoose");

function cnectWithDb()
{
    mongoose.connect(process.env.URL)
    .then(()=>console.log("DataBase Connected"));
}

module.exports=cnectWithDb;