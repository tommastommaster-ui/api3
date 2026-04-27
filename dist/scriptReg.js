"use strict";
var __awaiter = (this && this.__awaiter) || function (thisArg, _arguments, P, generator) {
    function adopt(value) { return value instanceof P ? value : new P(function (resolve) { resolve(value); }); }
    return new (P || (P = Promise))(function (resolve, reject) {
        function fulfilled(value) { try { step(generator.next(value)); } catch (e) { reject(e); } }
        function rejected(value) { try { step(generator["throw"](value)); } catch (e) { reject(e); } }
        function step(result) { result.done ? resolve(result.value) : adopt(result.value).then(fulfilled, rejected); }
        step((generator = generator.apply(thisArg, _arguments || [])).next());
    });
};
const formRegister = document.getElementById('registerPage');
formRegister.addEventListener("submit", (event) => __awaiter(void 0, void 0, void 0, function* () {
    event.preventDefault();
    const user = {
        name: document.getElementById("name").value,
        email: document.getElementById("email").value,
        password: document.getElementById("password").value,
        group_id: document.getElementById("group_id").value,
    };
    registerUser(user);
}));
function registerUser(user) {
    return __awaiter(this, void 0, void 0, function* () {
        const formData = new FormData();
        formData.append("name", user.name);
        formData.append("email", user.email);
        formData.append("password", user.password);
        formData.append("group_id", user.group_id);
        const result = yield fetch("http://webp-ilv-backend.cs.technikum-wien.at/messenger/registrieren.php", {
            method: "POST",
            body: formData
        });
        const server = yield result.json();
        console.log(server);
    });
}
