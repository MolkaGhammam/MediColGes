import React, { useContext } from "react";
import { ChatContext } from "../../context/ChatContext";

const PotentialChats = () => {
  const { users, loadingUsers, createChat, updateCurrentChat } = useContext(ChatContext);
  const loggedInUserId = localStorage.getItem("USER_ID");

  const handleUserClick = (user) => {
    // Assuming user._id is the ID of the clicked user
    createChat(loggedInUserId, user._id);
    updateCurrentChat(user);
  };

  return (
    <div className="all-users">
      {loadingUsers ? (
        <p>Loading users...</p>
      ) : (
        Array.isArray(users) && users.length > 0 ? (
          users.map((user, index) => (
            <div className={`single-user ${user.connected ? 'connected' : ''}`} key={user._id} onClick={() => handleUserClick(user)}>
              <span className="status-dot"></span>
              {user.nom} {user.prenom}
            </div>
          ))
        ) : (
          <p>No users available.</p>
        )
      )}
    </div>
  );
};

export default PotentialChats;
