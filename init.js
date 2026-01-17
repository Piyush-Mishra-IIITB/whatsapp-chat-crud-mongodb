const mongoose = require('mongoose');
const Chat=require("./models/chat");
const { v4: uuidv4 } = require("uuid");
main()
.then(()=> console.log("connected to mongodb"))
.catch(err => console.log(err));

async function main() {
  await mongoose.connect('mongodb://127.0.0.1:27017/whatsapp');
}
const all_msg=[{
    from:"a",
    to:"b",
    msg:"hii",
    created_at:new Date(),
    id:uuidv4()
},
{
    from:"c",
    to:"b",
    msg:"hiiiiiii",
    created_at:new Date(),
    id:uuidv4()
},
{
    from:"d",
    to:"b",
    msg:"hello",
    created_at:new Date(),
    id:uuidv4()
},{from:"e",
    to:"b",
    msg:"hey",
    created_at:new Date(),
    id:uuidv4()
}];

Chat.insertMany(all_msg);