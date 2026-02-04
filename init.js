const mongoose = require('mongoose');
const Chat = require("./models/chat.js");

async function main(){
    await mongoose.connect("mongodb://127.0.0.1:27017/whatsapp");
}

main()
.then((res)=>{
    console.log("connection successful");

})
.catch((err) =>{
    console.log(err);
});

 Chat.insertMany([
    {
        from:"lalu",
        to:"krishna",
        msg:"hello champ",
        created_at: new Date(),
    },
    {
        from:"neha",
        to:"priya",
        msg:"send me your examsheet",
        created_at: new Date(),
    },
    {
        from :"prince",
        to:"prajjwal",
        msg:"how are you prajjwal",
        created_at: new Date(),
    },
    {
        from:"ankit",
        to:"uday",
        msg:"what are you doing dude",
        created_at: new Date(),
    },
 ])