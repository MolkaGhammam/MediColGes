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
  const [users, setUsers] = useState([]);
  const [loadingUsers, setLoadingUsers] = useState(false);
  const [onlineUsers, setOnlineUsers] = useState([]);

  // useEffect(() => {
  //   const newSocket = io("http://localhost:3000");
  //   setSocket(newSocket);

  //   return () => {
  //     newSocket.disconnect();
  //   };
  // }, [user]);

  // useEffect(() => {
  //   if (socket === null) return;
  //   socket.emit("addNewUser", userId);
  //   socket.on("getOnlineUsers", (res) => {
  //     setOnlineUsers(res);
  //   });
  // }, [socket]);
  
  // useEffect(() => {
  //   console.log("onlineUsers", onlineUsers);
  // }, [onlineUsers]);

  useEffect(() => {
    const fetchUsers = async () => {
      setLoadingUsers(true);
      try {
        const response = await axios.get("http://localhost:3000/internaute");
        setUsers(response.data.data);
      } catch (error) {
        console.error("Error fetching users:", error);
      } finally {
        setLoadingUsers(false);
      }
    };

    fetchUsers();
  }, []);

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

  const sendTextMessage = useCallback(async (textMessage, sender, currentChatId, setTextMessage, messages) => {
    if (!textMessage) {
      console.log("You must type something...");
      return;
    }

    try {
      const response = await postRequest(`${baseUrl}/messages`, {
        chatId: currentChatId._id,
        senderId: currentChatId?.members[1],
        text: textMessage,
      });
      console.log("Response:", response)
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

      // setUserChats((prevChats) => {
      //   if (prevChats === null) {
      //     console.log(response.data.data);
      //     return [response.data.data];
          
      //   }
      //   return [...prevChats, response.data.data];
      // });
  
      return response.data.data;
    } catch (error) {
      console.error("Error creating chat:", error);
      throw error;
    }
  }, []);

  const getUserById = async (userId) => {
    try {
      const response = await axios.get(`http://localhost:3000/internaute/getById/${userId}`);
      return response.data.data; // Return the entire user data object
    } catch (error) {
      console.error("Error fetching user by ID:", error);
      return null; // Return null or handle the error as needed
    }
  };
  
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
        users,
        loadingUsers,
        getUserById,
      }}
    >
      {children}
    </ChatContext.Provider>
  );
};

export default ChatContextProvider;
