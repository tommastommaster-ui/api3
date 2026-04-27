const formRegister = document.getElementById('registerPage') as HTMLFormElement;

interface UserRegister {
    name: string;
    email: string;
    password: string;
    group_id: string;
}



formRegister.addEventListener("submit", async (event) => {
    event.preventDefault();

    const user: UserRegister = {
        name: (document.getElementById("name") as HTMLInputElement).value,
        email: (document.getElementById("email") as HTMLInputElement).value,
        password: (document.getElementById("password") as HTMLInputElement).value,
        group_id: (document.getElementById("group_id") as HTMLInputElement).value,
    }
    registerUser(user);
})


async function registerUser(user: UserRegister) {
    const formData = new FormData();
    formData.append("name", user.name);
    formData.append("email", user.email);
    formData.append("password", user.password);
    formData.append("group_id", user.group_id);
    const result = await fetch("http://webp-ilv-backend.cs.technikum-wien.at/messenger/registrieren.php", {
        method: "POST",
        body: formData
    })

    const server = await result.json();
    console.log(server);
}