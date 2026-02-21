const express=require("express");
const Notes=require("./models/notesmodel")
const path=require("path")
const cors=require("cors")
const app=express()
app.use(cors())
app.use(express.static("./public"))

app.use(express.json());

app.post("/notes",async (req,res)=>
{
    const {title,description}=req.body;
    const notes=await Notes.create({
        title,
        description,
    })
    res.status(201).json({
        message:"Notes Created successfully",
        notes
    })
})

app.get("/notes",async(req,res)=>
{
    const notes=await Notes.find({});
    res.status(200).json({
        message:"Notes Fetched Succesfull",
        notes,
    })
})

app.delete("/notes/:id",async (req,res)=>
{
    const id=req.params.id
    await Notes.findByIdAndDelete(id)
    res.status(200).json({
        message:"Deleteddddd",
    })
})

app.patch("/notes/:id",async (req,res)=>
{
    const{description}=req.body
    const id=req.params.id;
   const note= await Notes.findByIdAndUpdate(id,{description})
    res.status(201).json({
        message:"Desc Updated",
        description,
    })
})
console.log(__dirname);
app.use("*name",(req,res)=>
{
    res.sendFile(path.join(__dirname, "..","/public/index.html"))
})


module.exports=app