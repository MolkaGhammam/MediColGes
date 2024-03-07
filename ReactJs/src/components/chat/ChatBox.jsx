import React, { useContext, useEffect, useState } from "react";
import { ChatContext } from "../../context/ChatContext";
import { Stack } from "react-bootstrap";
import moment from "moment";
import InputEmoji from "react-input-emoji";
import axios from "axios";
import "../chat/ChatBox.css";

const ChatBox = () => {
  const { currentChat,user, isMessagesLoading, sendTextMessage } = useContext(ChatContext);
  const loggedInUserData = JSON.parse(localStorage.getItem("USER"));

  const [messages, setMessages] = useState([]);
  const [textMessage, setTextMessage] = useState("");

  useEffect(() => {
    const fetchMessages = async () => {
      if (!currentChat) {
        return;
      }

      try {
        const response = await axios.get(`http://localhost:3000/api/messages/${currentChat._id}`);
        setMessages(response.data);
       
    
    

     
       
      } catch (error) {
        console.error("Error fetching messages:", error);
      }
    };

    fetchMessages();
  }, [currentChat, messages]); // Add messages as a dependency

  if (!currentChat) {
    return (
      <p style={{ textAlign: "center", width: "100%" }}>
        No conversation selected yet...
      </p>
    );
  }

  if (isMessagesLoading) {
    return (
      <p style={{ textAlign: "center", width: "100%" }}>
        Loading Chat...
      </p>
    );
  }

  const handleSendMessage = () => {
   sendTextMessage(textMessage, user, currentChat, setTextMessage, messages);
  
    console.log("test",messages[0].senderId)
    ;
    console.log("user", loggedInUserData.data.data._id);
  };

  return (
    <Stack gap={4} className="chat-box">
      <div className="chat-header">
        {messages && messages.length > 0 && (
          <strong>{messages[0]?.senderName}</strong>
        )}
      </div>
      <Stack gap={3} className="messages">
        {messages && messages.length > 0 ? (
          messages.map((message) => (
            <Stack
            key={message._id}
            className={`message ${message.senderId === loggedInUserData?.data?.data?._id ? "self align-self-end" : "align-self-start"} flex-grow-0`}
          >
            <span className={message.senderId === loggedInUserData?.data?.data?._id ? "sent-message" : "received-message"}>{message.text}</span>
            <span className="message-time">{moment(message.createdAt).calendar()}</span>
          </Stack>
          
          ))
        ) : (
          <p>No messages</p>
        )}
      </Stack>
      <Stack direction="horizontal" gap={3} className="chat-input flex-grow-0">
        <InputEmoji value={textMessage} onChange={setTextMessage} fontFamily="nunito" borderColor="rgba(72,112,223, 0.2)" />
        <button className="send-btn" onClick={handleSendMessage}>
          <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" fill="currentColor" className="bi bi-send" viewBox="0 0 16 16">
            <path d="M15.854.146a.5.5 0 0 1 .11.54l-5.819 14.547a.75.75 0 0 1-1.329.124l-3.178-4.995L.643 7.184a.75.75 0 0 1 .124-1.33L15.314.037a.5.5 0 0 1 .54.11ZM6.636 10.07l2.761 4.338L14.13 2.576zm6.787-8.201L1.591 6.602l4.339 2.76z"/>
          </svg>   
        </button>
      </Stack>
    </Stack>
  );
};

export default ChatBox;
