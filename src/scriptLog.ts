let token: string | null = null;
let id: string | null = null;
let currentChatUserId: string | null = null;

interface UserLogin {
    nameEmail: string;
    password: string;
}

const formLogin = document.getElementById('loginPage') as HTMLFormElement;
const container = document.getElementById("messages") as HTMLDivElement;
const chatWindow = document.getElementById("chatWindow") as HTMLDivElement;

formLogin.addEventListener("submit", async (event) => {
    chatWindow.classList.remove("display");
    token = null;
    id = null;
    currentChatUserId = null;
    event.preventDefault();

    const user: UserLogin = {
        nameEmail: (document.getElementById("username_or_email") as HTMLInputElement).value,
        password: (document.getElementById("password") as HTMLInputElement).value,
    }

    await loginUser(user);
    await loadUsers();
})

async function loginUser(user: UserLogin) {
    const formData = new FormData();
    formData.append("username_or_email", user.nameEmail);
    formData.append("password", user.password);
    const result = await fetch("http://webp-ilv-backend.cs.technikum-wien.at/messenger/login.php", {
        method: "POST",
        body: formData
    })

    const data = await result.json();
    if (data.token && data.id) {
        token = data.token;
        id = data.id;
    }
}

async function loadUsers() {
    if (token && id) {
        const url = `http://webp-ilv-backend.cs.technikum-wien.at/messenger/get_users.php?token=${token}&id=${id}`;
        const result = await fetch(url, {
            method: "GET"
        });

        const users = await result.json();
        console.log(users);
        renderUsers(users);
    }
}


//Task 1 renderUser mit BUtton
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
            if (token && id) {
                loadConversation();
            }
            const chatWindow = document.getElementById("chatWindow") as HTMLDivElement;
            chatWindow.classList.add("display");


        });
        list.appendChild(p);
        list.appendChild(button);
    });
}
//Task 2 LoadConvo as bubble
async function loadConversation() {
    const url = `http://webp-ilv-backend.cs.technikum-wien.at/messenger/get_conversation.php?token=${token}&user1_id=${id}&user2_id=${currentChatUserId}`;
    const result = await fetch(url, {
        method: "GET"
    })
    const conversation = await result.json();
    console.log(conversation);
    if (id) {
        renderMessages(conversation);
    }

}

function renderMessages(messages: any[]) {

    container.innerHTML = "";

    messages.forEach(message => {
        const div = document.createElement("div");

        const isMine = message.sender_id === id;

        div.classList.add("message");
        div.classList.add(isMine ? "mine" : "other");

        div.textContent = message.message;

        container.appendChild(div);
    });
}

//Task 3 send Message

const chatForm = document.getElementById("chat-form") as HTMLFormElement;
chatForm.addEventListener("submit", async (event) => {
    event.preventDefault();

    if (!token || !id || !currentChatUserId) return;

    const input = document.getElementById("chatInput") as HTMLInputElement;
    const message = input.value.trim(); 

    if (!message) return;

    await sendMessage(message);

    input.value = "";

    await loadConversation();
});

async function sendMessage(message: string) {
    if (token && id && currentChatUserId) {
        const formData = new FormData();
        formData.append("token", token);
        formData.append("sender_id", id);
        formData.append("receiver_id", currentChatUserId);
        formData.append("message", message);
        const result = await fetch("http://webp-ilv-backend.cs.technikum-wien.at/messenger/send_message.php",
            {
                method: "POST",
                body: formData
            }
        );
        const response = await result.json();
        console.log("Nachricht gesendet:", response);
    }
}