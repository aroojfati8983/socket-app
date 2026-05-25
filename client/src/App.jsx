import React, { useState } from 'react'
import io from 'socket.io-client'
import Chat from './Chat'
import music from './mixkit-tile-game-reveal-960.wav';

const socket = io.connect("http://localhost:6654")

function App() {

   const[userName,setUserName]=useState("");
  const[room,setRoom]=useState("");

  const [showChat,setShowChat]=useState(false);
  const notification=new Audio(music);

  const joinChat=()=>{
    if(userName!=="" && room!=="" ){
      socket.emit("join_room",room);

      setShowChat(true)
    notification.play();
    }
  }   
  const handleKeyPress = (e) => {
    if (e.key === "Enter") {
      joinChat();
    }
  };  
  return (
  <div className='inputfield'>
      {!showChat &&(
     <div className='joinChat'>
 <h1>Join Chat</h1>
     <input className='input' type="text" placeholder='Enter Name' onChange={(e)=>{setUserName(e.target.value)} }/>

     <input className='inputid'  type="text" placeholder=' Enter Room ID'  
     onChange={(e)=>{ setRoom(e.target.value) }}
            onKeyPress={handleKeyPress} 
            />
     <button onClick={joinChat}>Join</button>
     </div>
     
      )}

{showChat &&
(
   <Chat socket={socket} username={userName} room={room} />
)
}
    </div>


  )
}

export default App