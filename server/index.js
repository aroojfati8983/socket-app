const express=require('express');

const cors=require('cors');

const { Server }= require('socket.io');

const http =require('http');



const app=express();
const server = http.createServer(app);
const io = new Server(server,{
    cors:{
        origin:"http://localhost:5173",
        methods:["Get","Put","Post"]
    },
});


io.on("connection",(socket)=>{console.log(socket.id);
    socket.on("join_room",(data)=>{
        socket.join(data);
        console.log(`UserID:- ${socket.id} joined room:${data}`);

        
    }); 

    socket.on("send_message",(data)=>{
        console.log("send message data",data);
        
        socket.to(data.room).emit("receive_message",data);
    })
    socket.on("disconnect",()=>{
        console.log("User Disconnect..",socket.id);
        
    })
    
})

app.use(cors());

app.use(express.json());    
const port= 6654;
app.get("/",(req,res)=>{
    res.send("Hello Arooj")
})



server.listen(port ,()=>{
    console.log(`Server is running on port ${port}`);
});