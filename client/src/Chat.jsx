import React, { useEffect, useState, useRef } from 'react'
import music from './iphone-sms-tone-original-mp4-5732.mp3'

function Chat({ socket, username, room }) {
  const [currentMessage, setCurrentMessage] = useState("");
  const [messageList, setMessageList] = useState([]);
  const notification = new Audio(music);
  const inputRef = useRef(null);

  const sendMessage = async () => {
    if (currentMessage.trim() !== "") {
      const now = new Date();
      const messageDate = {
        id: Math.random(),
        room: room,
        author: username,
        message: currentMessage,
        time: now.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })
      };
      await socket.emit("send_message", messageDate);
      setMessageList((list) => [...list, messageDate]);
      setCurrentMessage("");
      notification.play();
    }
  };

  useEffect(() => {
    const handleRecevingMsg = (data) => {
      setMessageList((list) => [...list, data]);
      notification.play();
    };
    
    socket.on("receive_message", handleRecevingMsg);
    
    return () => {
      socket.off("receive_message", handleRecevingMsg);
    };
  }, [socket]);

  // Auto focus on input
  useEffect(() => {
    if (inputRef.current) {
      inputRef.current.focus();
    }
  }, []);

  const containRef = useRef(null);
  
  useEffect(() => {
    if (containRef.current) {
      containRef.current.scrollTop = containRef.current.scrollHeight;
    }
  }, [messageList]);

  return (
    <div className="chat_container">
   <div className="welcome-badge">
  👤 {username}
</div>
      <div className='chat_bot'>
        <div className='auto_scrolling-div' ref={containRef}>
          {messageList.map((data) => (
            <div key={data.id} className="message_content" id={username === data.author ? "you" : "other"}>
              <div>
                <div className='msg' id={username === data.author ? "y" : "b"}>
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
          <input 
            ref={inputRef}
            value={currentMessage} 
            type="text" 
            placeholder='Type your message...'
            onChange={(e) => setCurrentMessage(e.target.value)}
            onKeyDown={(e) => {
              if (e.key === "Enter") sendMessage();
            }}
          />
          <button onClick={sendMessage}>&#9658;</button>
        </div>
      </div>
    </div>
  )
}

export default Chat