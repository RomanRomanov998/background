import { getRandomColor } from "./utils.js";

function initApp() {
    console.log("Hello World");
    const button = document.createElement("button");
    button.className = "button";
    button.textContent = "Изменить цвет страницы";

    document.body.append(button);

    button.addEventListener("click", () => {
        document.body.style.backgroundColor = getRandomColor();
    })
}

export default initApp;

