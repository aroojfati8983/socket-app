import React, { useEffect, useState,useRef } from 'react'
import music from './iphone-sms-tone-original-mp4-5732.mp3'


function Chat( {socket,username,room}){
  
const [currentMessage,setCurrentMessage]=useState("");
const [messageList,setMessageList]=useState([]);


const notification=new Audio(music);


const sendMessage=async()=>{
if(currentMessage !==""){
  const messageDate={
    id:Math.random(),
    room:room,
    author:username,
    message:currentMessage,
    time:(new Date(Date.now()).getHours()%12)+":"+
    new Date(Date.now()).getMinutes(),
  };
  await socket.emit("send_message",messageDate);
  setMessageList((list)=>[...list,messageDate]);
  setCurrentMessage("");
  notification.play();
  
}
} ;

useEffect(()=>{
  const handleRecevingMsg=(data)=>{
    setMessageList((list)=>[...list,data]);
  };
  socket.on("receive_message",handleRecevingMsg)
  
  return()=>{
  socket.off("receive_message",handleRecevingMsg)

  };

},[socket]);


const containRef=useRef(null);

useEffect(()=>{
     if (containRef.current) {
  containRef.current.scrollTop=containRef.current.scrollHeight;
     }
},[messageList])
 return (
    <div>
      <div className="chat_container">
        <h1>welcome {username}</h1>
        <div className='chat_bot'>
          <div className='auto_scrolling-div'
          ref={containRef}
           style={{
            height:"450px",
            overflow:"auto",
            border:"2px solid purple",

           }}
          >
            {messageList.map((data)=>(
              <div key={data.id} className="message_content" 
              id={username==data.author?"you":"other"}
              >
<div>
  <div className='msg' id={username ==data.author?"y":"b"}>
    <p>{data.message}</p>
</div>
<div className='msg_detail'>
  <p>{data.author}</p>
  <p>{data.time}</p>
  </div>
</div>
              </div>

            ))}

          </div>
          <div className='chat_body'>
            <input value={currentMessage} type="text" placeholder='type your Message'
            onChange={(e)=> setCurrentMessage(e.target.value)}
            onKeyDown={(e)=> {
              e.key==="Enter" && sendMessage();
            }}/>
            <button onClick={sendMessage}>&#9658;</button>
          </div>
        </div>
      </div>
      
      </div>
  )
}

export default Chat