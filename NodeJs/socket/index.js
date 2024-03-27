const { Server } = require("socket.io");

const io = new Server({ cors: { origin: "http://localhost:5173" } });
let onlineUsers = [];

io.on("connection", (socket) => {
    console.log("new connection", socket.id);

    // Ecoute de l'événement "addNewUser"
    socket.on("addNewUser", (userId) => {
        // Vérifie si l'utilisateur est déjà en ligne
        if (!onlineUsers.some((user) => user.userId === userId)) {
            onlineUsers.push({
                userId,
                socketId: socket.id,
            });

            console.log("onlineUsers", onlineUsers);
            
            io.emit("getOnlineUsers", onlineUsers);
        }
    });
});

io.listen(3000);
