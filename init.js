const mongoose = require("mongoose");
const Chat = require("./models/chat.js");

main()
.then(() => {
    console.log("Connection successful");
})
.catch(err => console.log(err));

async function main() {
    await mongoose.connect("mongodb://127.0.0.1:27017/whatsapp");
}

let allChats = [
    {
        from : "Nidhi",
        to : "Swayam",
        msg : " We are going out for dinner tonight",
        created_at : new Date
    },
     {
        from : "rohit",
        to : "mohit",
        msg : " Teach me JS callbacks",
        created_at : new Date
    },
     {
        from : "Amit",
        to : "Sumit",
        msg : " LL the best",
        created_at : new Date
    },
];

Chat.insertMany(allChats);