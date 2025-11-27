const emailInput = document.getElementById('gmail_input')
const emailButton = document.getElementById('gmail_button')
const emailResult = document.getElementById('gmail_result')

const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/

emailButton.onclick = () => {
    const email = emailInput.value

    if (emailRegex.test(email)) {
        emailResult.textContent = "Email правильный 👍"
        emailResult.style.color = "green"
    } else {
        emailResult.textContent = "Email неправильный 👎"
        emailResult.style.color = "red"
    }
}

const small = document.querySelector(".small");
const big = document.querySelector(".big");

let position = 0;

function move() {
    position++;

    small.style.left = position + "px";

    const max = big.clientWidth - small.clientWidth;

    if (position < max) {
        requestAnimationFrame(move);
    }
}
move();
