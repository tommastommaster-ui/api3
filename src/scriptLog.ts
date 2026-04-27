let token: string | null = null;
let id: string | null = null;
let currentChatUserId: string | null = null;

interface UserLogin {
    nameEmail: string;
    password: string;
}

const formLogin = document.getElementById('loginPage') as HTMLFormElement;

formLogin.addEventListener("submit", async (event) => {
    event.preventDefault();

    const user: UserLogin = {
        nameEmail: (document.getElementById("username_or_email") as HTMLInputElement).value,
        password: (document.getElementById("password") as HTMLInputElement).value,
    }
    await loginUser(user);
    getUsers();

})

const chatForm = document.getElementById("chat-form") as HTMLFormElement;

chatForm.addEventListener("submit", async (event) => {
    event.preventDefault();

    if (!token || !id || !currentChatUserId) return;

    const input = document.getElementById("chatInput") as HTMLInputElement;
    const message = input.value;

    if (message.trim() === "") return;

    await sendMessage(token, id, currentChatUserId, message);

    input.value = ""; // Input leeren

    // optional: Chat neu laden
    await loadConversation(token, id, currentChatUserId);
});

async function loginUser(user: UserLogin) {
    const formData = new FormData();
    formData.append("username_or_email", user.nameEmail);
    formData.append("password", user.password);
    const result = await fetch("http://webp-ilv-backend.cs.technikum-wien.at/messenger/login.php", {
        method: "POST",
        body: formData
    })

    const server = await result.json();
    if (server.token && server.id) {
        token = server.token;
        id = server.id;
    }
    console.log(server);
}

async function getUsers() {
    if (token && id) {
        const tokenReady = token;
        const idReady = id;
        const formData = new FormData();
        formData.append("token", tokenReady);
        formData.append("id", idReady);
        const url = `http://webp-ilv-backend.cs.technikum-wien.at/messenger/get_users.php?token=${token}&id=${id}`;
        const result = await fetch(url, {
            method: "GET"
        });

        const users = await result.json();
        console.log(users);
        if (token && id) {
            renderUsers(users);
            if (currentChatUserId) {
                loadConversation(token, id, currentChatUserId);
            }
        }

    }

}

async function loadConversation(token: string, user: string, user2: string) {
    const url = `http://webp-ilv-backend.cs.technikum-wien.at/messenger/get_conversation.php?token=${token}&user1_id=${user}&user2_id=${user2}`;
    const result = await fetch(url, {
        method: "GET"
    })
    const conversation = await result.json();
    console.log(conversation);
    if(id)
    {
        renderMessages(conversation, id);
    }
    

}

function renderMessages(messages: any[], id: string) {
    const container = document.getElementById("messages") as HTMLDivElement;

    container.innerHTML = "";

    messages.forEach(msg => {
        const div = document.createElement("div");

        const isMine = msg.sender_id !== id;
        

        div.classList.add("message");
        div.classList.add(isMine ? "mine" : "other");

        div.textContent = msg.message;

        container.appendChild(div);
    });
}

function renderUsers(users: any[]) {
    const list = document.getElementById("userList") as HTMLDivElement;

    list.innerHTML = "";

    users.forEach(user => {

        const p = document.createElement("p");
        p.textContent = `${user.id} - ${user.name} Group ${user.group_id}`;
        const button = document.createElement("button");
        button.textContent = "Chat";

        button.addEventListener("click", () => {
            currentChatUserId = user.id;
            if(token && id)
            {
                loadConversation(token, id, user.id);
            }
            const chatWindow = document.getElementById("chatWindow") as HTMLDivElement;
            chatWindow.classList.add("display");
            
            
        });
        list.appendChild(p);
        list.appendChild(button);
    });
}

async function sendMessage(
    token: string,
    sender_id: string,
    receiver_id: string,
    message: string
) {
    const formData = new FormData();
    formData.append("token", token);
    formData.append("sender_id", sender_id);
    formData.append("receiver_id", receiver_id);
    formData.append("message", message);

    const result = await fetch(
        "http://webp-ilv-backend.cs.technikum-wien.at/messenger/send_message.php",
        {
            method: "POST",
            body: formData
        }
    );

    const response = await result.json();
    console.log("Nachricht gesendet:", response);
}
