
<div align="center">

# 🩺 MediColGes

### A collaborative platform for multimodal medical data collection

*Built for researchers, healthcare professionals and medical institutions*

![React](https://img.shields.io/badge/React-20232A?style=for-the-badge&logo=react&logoColor=61DAFB)
![Node.js](https://img.shields.io/badge/Node.js-339933?style=for-the-badge&logo=nodedotjs&logoColor=white)
![Express](https://img.shields.io/badge/Express-000000?style=for-the-badge&logo=express&logoColor=white)
![MongoDB](https://img.shields.io/badge/MongoDB-47A248?style=for-the-badge&logo=mongodb&logoColor=white)
![Socket.IO](https://img.shields.io/badge/Socket.IO-010101?style=for-the-badge&logo=socketdotio&logoColor=white)
![Azure Pipelines](https://img.shields.io/badge/Azure_Pipelines-0078D7?style=for-the-badge&logo=azurepipelines&logoColor=white)

🏆 **Top 10 of 100+ projects** · ⭐ **Named best project by the client** · 🎓 **ESPRIT academic team project**

[▶️ Watch the demo](https://youtu.be/7JAIVrqPH-w)

</div>

---

## 📖 Overview

MediColGes is a configurable platform for the collection, preprocessing and normalization of medical data. It helps healthcare teams run data collection projects together, manage members, build forms, and collaborate remotely.

## ✨ Features

| | Feature |
|---|---|
| 📁 | Create and manage data collection projects |
| 👥 | Manage project members |
| 📝 | Generate forms for medical data collection |
| 🧹 | Collect, preprocess and normalize medical data |
| 🔒 | Secure sharing of images and medical data |
| 💬 | Real-time chat for remote collaboration between doctors |

## 💬 My contribution: the real-time doctors' chat

I designed and built the chat module with **Socket.IO**, in a Messenger-style interface reserved for doctors:

- ⚡ **Real-time messaging** between doctors
- 🟢 **Online presence**: see at a glance who is available
- 🖼️ **Medical term images**: image generation for medical terms, to support clear communication between doctors
- 🛡️ **Language moderation**: bad-language detection that flags inappropriate or offensive messages and keeps conversations professional

I also took part in the design and development of the rest of the platform with my team.

## 🏗️ Architecture

```mermaid
flowchart LR
    A[React client] <-->|REST API| B[Express server]
    A <-->|Socket.IO| B
    B <--> C[(MongoDB)]
```

## 🛠️ Tech stack

| Layer | Technology |
|---|---|
| Frontend | React.js |
| Backend | Node.js, Express.js |
| Database | MongoDB |
| Real-time | Socket.IO |
| CI | Azure Pipelines |

## 🚀 Getting started

```bash
# 1. Install dependencies
cd NodeJs && npm install
cd ../ReactJs && npm install

# 2. Configure the backend (never commit this file)
#    In NodeJs/, create a .env file with your own MongoDB
#    connection string and any API keys the project needs.

# 3. Run the app
cd ../NodeJs && npm start
cd ../ReactJs && npm start
```

## 👥 Team

| Name | |
|---|---|
| Mondher Arfaoui | 🤝 Team member |
| Abdesslam Ghodhbeny | 🤝 Team member |
| Billel Zouaoui | 🤝 Team member |
| Molka Ghammam | 💬 Real-time chat |

## ⚠️ Notice

This is an academic project. It contains no real patient data, and all data shown in the demo and screenshots is fictional.

<!--
Add screenshots here once they are ready, in a docs/ folder:
![Real-time chat](docs/chat.png)
-->
