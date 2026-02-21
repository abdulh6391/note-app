const app=require("./src/app")
require("dotenv").config()
const cnectWithDb=require("./src/config/database");

cnectWithDb();




app.listen(3004,()=>console.log("Server Started"));