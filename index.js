const mongoose = require('mongoose');
const express=require("express");
const app=express();
const { v4: uuidv4 } = require("uuid");
app.use(express.urlencoded({ extended: true }));
const methodOverride = require("method-override");
app.use(methodOverride("_method"));

const port =3000;
const path=require("path");
app.set("view engine","ejs");
const Chat=require("./models/chat");
app.set("views",path.join(__dirname,"views"));
app.use(express.static(path.join(__dirname,"public")));
app.listen(port,()=>{
    console.log("server is started");
});

main()
.then(()=> console.log("connected to mongodb"))
.catch(err => console.log(err));

async function main() {
  await mongoose.connect('mongodb://127.0.0.1:27017/whatsapp');
};
app.get("/",async (req,res)=>{
    const chats=await Chat.find();
    console.log(chats);
    res.render("home",{chats:chats});
});

app.get("/chats/new",(req,res)=>{
    res.render("new_chat");

});
app.post("/chats",(req,res)=>{
    let {from,to,msg}=req.body;
    let  newChat=new Chat({
        from:from
        ,to:to
        ,msg:msg
        ,created_at:new Date(),
    });
    newChat.save()
    .then((result)=>{
         
         res.redirect("/");
    })
    .catch((err)=>{
        console.log(err);
        res.send("error is occured");
    })
    
});
app.get("/chats/:id/edit",async (req,res)=>{
    let {id}=req.params;
    let Content=await Chat.findById(id);
    if (!Content) {
    return res.status(404).send("Chat not found");
    }
    console.log(Content);
    res.render("edit",{Content});
    
});
app.patch("/chats/:id",async (req,res)=>{
    let {id}=req.params;
    let { msg } = req.body;
    await Chat.findByIdAndUpdate(id,{msg:msg});
    res.redirect("/");
});
app.delete("/chats/:id", async(req,res)=>{
    let {id}=req.params;
    await Chat.deleteOne({_id:id});
    res.redirect("/");
});