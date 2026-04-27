var __awaiter = (this && this.__awaiter) || function (thisArg, _arguments, P, generator) {
    function adopt(value) { return value instanceof P ? value : new P(function (resolve) { resolve(value); }); }
    return new (P || (P = Promise))(function (resolve, reject) {
        function fulfilled(value) { try { step(generator.next(value)); } catch (e) { reject(e); } }
        function rejected(value) { try { step(generator["throw"](value)); } catch (e) { reject(e); } }
        function step(result) { result.done ? resolve(result.value) : adopt(result.value).then(fulfilled, rejected); }
        step((generator = generator.apply(thisArg, _arguments || [])).next());
    });
};
import { renderUsers, renderMessages } from "./chatUi.js";
let token = null;
let id = null;
export let currentChatUserId = null;
export let clicked = false;
export function setCurrentChatUser(userId) {
    currentChatUserId = userId;
}
export function setClicked(bool) {
    clicked = bool;
}
const formLogin = document.getElementById('loginPage');
formLogin.addEventListener("submit", (event) => __awaiter(void 0, void 0, void 0, function* () {
    event.preventDefault();
    const user = {
        nameEmail: document.getElementById("username_or_email").value,
        password: document.getElementById("password").value,
    };
    yield loginUser(user);
    getUsers();
}));
function loginUser(user) {
    return __awaiter(this, void 0, void 0, function* () {
        const formData = new FormData();
        formData.append("username_or_email", user.nameEmail);
        formData.append("password", user.password);
        const result = yield fetch("http://webp-ilv-backend.cs.technikum-wien.at/messenger/login.php", {
            method: "POST",
            body: formData
        });
        const server = yield result.json();
        if (server.token && server.id) {
            token = server.token;
            id = server.id;
        }
        console.log(server);
    });
}
function getUsers() {
    return __awaiter(this, void 0, void 0, function* () {
        if (token && id) {
            const tokenReady = token;
            const idReady = id;
            const formData = new FormData();
            formData.append("token", tokenReady);
            formData.append("id", idReady);
            const url = `http://webp-ilv-backend.cs.technikum-wien.at/messenger/get_users.php?token=${token}&id=${id}`;
            const result = yield fetch(url, {
                method: "GET"
            });
            const users = yield result.json();
            console.log(users);
            if (token && id) {
                renderUsers(users);
                if (clicked && currentChatUserId) {
                    loadConversation(token, id, currentChatUserId);
                }
            }
        }
    });
}
function loadConversation(token, user, user2) {
    return __awaiter(this, void 0, void 0, function* () {
        const url = `http://webp-ilv-backend.cs.technikum-wien.at/messenger/get_conversation.php?token=${token}&user1_id=${user}&user2_id=${user2}`;
        const result = yield fetch(url, {
            method: "GET"
        });
        const conversation = yield result.json();
        console.log(conversation);
        renderMessages(conversation, token);
    });
}
function sendMessage(token, sender_id, receiver_id, message) {
    return __awaiter(this, void 0, void 0, function* () {
        const formData = new FormData();
        formData.append("token", token);
        formData.append("sender_id", sender_id);
        formData.append("receiver_id", receiver_id);
        formData.append("message", message);
        const result = yield fetch("http://webp-ilv-backend.cs.technikum-wien.at/messenger/send_message.php", {
            method: "POST",
            body: formData
        });
        const response = yield result.json();
        console.log("Nachricht gesendet:", response);
    });
}
const chatForm = document.getElementById("chat-form");
chatForm.addEventListener("submit", (event) => __awaiter(void 0, void 0, void 0, function* () {
    event.preventDefault();
    if (!token || !id || !currentChatUserId)
        return;
    const input = document.getElementById("chatInput");
    const message = input.value;
    if (message.trim() === "")
        return;
    yield sendMessage(token, id, currentChatUserId, message);
    input.value = ""; // Input leeren
    // optional: Chat neu laden
    yield loadConversation(token, id, currentChatUserId);
}));
export function openChat(userId) {
    return __awaiter(this, void 0, void 0, function* () {
        currentChatUserId = userId;
        if (!token || !id)
            return;
        const conversation = yield loadConversation(token, id, userId);
        renderMessages(conversation, id);
    });
}
