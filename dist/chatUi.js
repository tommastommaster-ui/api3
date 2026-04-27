import { setCurrentChatUser, openChat } from "./scriptLog.js";
export function renderUsers(users) {
    const list = document.getElementById("userList");
    list.innerHTML = "";
    users.forEach(user => {
        const p = document.createElement("p");
        p.textContent = `${user.id} - ${user.name} Group ${user.group_id}`;
        const button = document.createElement("button");
        button.textContent = "Chat";
        button.addEventListener("click", () => {
            setCurrentChatUser(user.id);
            openChat(user.id);
            //loadConversation(token, id, user.id);
            const chatWindow = document.getElementById("chatWindow");
            chatWindow.classList.add("display");
        });
        list.appendChild(p);
        list.appendChild(button);
    });
}
export function renderMessages(messages, token) {
    const container = document.getElementById("messages");
    container.innerHTML = "";
    console.log("debug");
    messages.forEach(msg => {
        const div = document.createElement("div");
        const isMine = msg.sender_id === token;
        div.classList.add("message");
        div.classList.add(isMine ? "mine" : "other");
        div.textContent = msg.message;
        container.appendChild(div);
    });
}
