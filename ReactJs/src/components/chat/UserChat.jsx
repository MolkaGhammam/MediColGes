import React, { useState, useEffect } from "react";
import { Stack } from "react-bootstrap";
import { format } from "date-fns";
import "../chat/UserChat.css"; // Import the CSS file for styling

const UserChat = ({ chat, user, getUserById }) => {
  const [receiver, setReceiver] = useState(null);

  // Fonction pour formater la date
  const formatDate = (dateString) => {
    const date = new Date(dateString);
    return format(date, "MMM dd, yyyy hh:mm a");
  };

  useEffect(() => {
    const fetchReceiver = async () => {
      const receiverId = chat?.members.find((member) => member !== user.data.data._id);
      const user2 = await getUserById(receiverId);
      setReceiver(user2);
    };

    fetchReceiver();
  }, [chat, user, getUserById]);

  const userStatus = "Online"; // Statut statique pour l'exemple

  // Déterminer la classe du point vert en fonction du statut de l'utilisateur
  const statusDotClass = userStatus === "Online" ? "user-status-dot" : "";

//   return (
//     <div className="">
//       <Stack direction="horizontal" gap={3} className=" align-items-center p-2 justify-content-between">
//         <div className="user-info d-flex align-items-center">
//           <div className="user-avatar">
//             {user.data.data.nom.charAt(0)}
//             {user.data.data.prenom.charAt(0)}
//           </div>
//           <div className="user-details">
//             <div className="user-name">{user.data.data.nom} {user.data.data.prenom}</div>
//             {userStatus && <div className={`user-status ${userStatus.toLowerCase()}`}>{userStatus}</div>}
//           </div>
//         </div>
//         <div className="chat-meta d-flex flex-column align-items-end">
//           <div className="chat-date">{formatDate(chat?.createdAt)}</div>
//         </div>
//       </Stack>
//     </div>
//   );
// };
  return (
    <div className="">
      <Stack direction="horizontal" gap={3} className=" align-items-center p-2 justify-content-between">
        <div className="user-info d-flex align-items-center">
          <div className="user-avatar">
          {receiver ? receiver.nom.charAt(0) : ""}
          </div>
          <div className="user-details">
          <div className="user-name">{receiver ? `${receiver.nom} ${receiver.prenom}` : ""}</div>
            {userStatus && <div className={`user-status ${userStatus.toLowerCase()}`}>{userStatus}</div>}
          </div>
        </div>
        <div className="chat-meta d-flex flex-column align-items-end">
          <div className="chat-date">{formatDate(chat?.createdAt)}</div>
        </div>
      </Stack>
    </div>
  );
};

export default UserChat;
