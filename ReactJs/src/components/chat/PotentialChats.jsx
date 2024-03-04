import React, { useContext } from "react";
import { ChatContext } from "../../context/ChatContext";

const PotentialChats = () => {
  const { potentialChats, createNewDiscussion } = useContext(ChatContext);
  console.log("pchats", potentialChats);

  const handleUserClick = (user) => {
    createNewDiscussion(user);
  };

  return (
    <div className="all-users">
    
      {potentialChats &&
        potentialChats.map((u, index) => (
          <div className="single-user" key={index} >
            {u.data.data.nom}

            <span className="user-online"></span>
          </div>
        ))}
    </div>
  );
};

export default PotentialChats;
