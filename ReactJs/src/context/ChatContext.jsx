import React, { createContext, useState, useEffect, useCallback } from "react";
import { baseUrl, getRequest, postRequest } from "../utils/services";
import axios from "axios";

export const ChatContext = createContext();

export const ChatContextProvider = ({ children, user }) => {
  const userId = localStorage.getItem("USER_ID");

  const [userChats, setUserChats] = useState(null);
  const [isUserChatsLoading, setIsUserChatsLoading] = useState(false);
  const [userChatsError, setUserChatsError] = useState(null);
  const [potentialChats, setPotentialChats] = useState([]);
  const [currentChat, setCurrentChat] = useState(null);
  const [messages, setMessages] = useState([]);
  const [isMessagesLoading, setIsMessagesLoading] = useState(false);
  const [messagesError, setMessagesError] = useState(null);
  const [sendTextMessageError, setSendTextMessageError] = useState(null);
  const [newMessage, setNewMessage] = useState(null);
 
  useEffect(() => {
    const getUsers = async () => {
      const response = await axios.get(`http://localhost:3000/internaute/`);
      console.log("vvvvvvvvvvvvv", response.data);
    
      if (response.error) {
        return console.log("Error fetching users", response);
      }
    
      // Assurez-vous que response.data est bien un tableau
      if (!Array.isArray(response.data.data)) {
        return console.log("Invalid response data:", response.data);
      }
    
      const pChats = response.data.data.filter((u) => {
        // Vérifiez si u._id est défini avant de le comparer
        if (!u._id || user._id === u._id) return false;
    
        if (userChats) {
          isChatCreated = userChats?.some((chat) => {
            return chat.members[0] === u._id || chat.members[1] === u._id;
          });
        }
        return !isChatCreated;
      });
      setPotentialChats(pChats);
    };
    
    

    getUsers();
  }, [userChats]);

  useEffect(() => {
    const getUserChats = async () => {
      setIsUserChatsLoading(true);
      setUserChatsError(null);

      try {
        const url = `${baseUrl}/chats/${userId}`;
        const response = await getRequest(url);

        if (response.error) {
          throw new Error(response.message);
        }

        setUserChats(response.data);
      } catch (error) {
        console.error("Error fetching user chats:", error);
        setUserChatsError(error.message);
      } finally {
        setIsUserChatsLoading(false);
      }
    };

    if (userId) {
      getUserChats();
    }
  }, [userId]);
 
  useEffect(() => {
    const getMessages = async () => {
      if (!currentChat) {
        return;
      }

      setIsMessagesLoading(true);
      setMessagesError(null);

      try {
        const response = await getRequest(`${baseUrl}/messages/${currentChat?._id}`);

        if (response.error) {
          throw new Error(response.message);
        }

        setMessages(response.data);
      } catch (error) {
        console.error("Error fetching messages:", error);
        setMessagesError(error.message);
      } finally {
        setIsMessagesLoading(false);
      }
    };

    getMessages();
  }, [currentChat]);

  const sendTextMessage = useCallback(async (textMessage, sender, currentChatId, setTextMessage,messages) => {
   
    if (!textMessage) {
      console.log("You must type something...");
      return;
    }
    
  
    try {
      const response = await postRequest(`${baseUrl}/messages`, {
        chatId: currentChatId._id,
        senderId: currentChatId?.members[1], // Utilisation de sender._id
        text: textMessage,
      },);
      console.log("azeaze",response)
      if (response.error) {
        throw new Error(response.message);
      }
  
      setNewMessage(response.data);
      setTextMessage("");
    } catch (error) {
      console.error("Error sending message:", error.message);
      setSendTextMessageError(error.message);
    }
  }, []);
  
  

  const updateCurrentChat = useCallback((chat) => {
    setCurrentChat(chat);
  }, []);

  const createChat = useCallback(async (firstId, secondId) => {
    try {
      const response = await axios.post(
        `${baseUrl}/chats`,
        JSON.stringify({
          firstId,
          secondId,
        })
      );

      if (response.data.error) {
        throw new Error(response.data.message);
      }

      setUserChats((prevChats) => [...prevChats, response.data]);
      return response.data;
    } catch (error) {
      console.error("Error creating chat:", error);
      throw error;
    }
  }, []);

 

  return (
    <ChatContext.Provider
      value={{
        userChats,
        isUserChatsLoading,
        userChatsError,
        potentialChats,
        currentChat,
        createChat,
        updateCurrentChat,
        messages,
        isMessagesLoading,
        messagesError,
        sendTextMessage,
      
      }}
    >
      {children}
    </ChatContext.Provider>
  );
};

export default ChatContextProvider;
