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
const parent = document.querySelector('.parent_block');
const child = document.querySelector('.child_block');

let x = 0;
let y = 0;
let speed = 11;
let direction = "right";

const transforms = {
    right: "scaleX(1)",
    down: "rotate(90deg)",
    left: "scaleX(-1)",
    up: "rotate(-90deg)"
};

function moveAlongBorder() {
    const parentWidth = parent.clientWidth;
    const parentHeight = parent.clientHeight;
    const childWidth = child.clientWidth;
    const childHeight = child.clientHeight;

    if (direction === "right") {
        x += speed;
        if (x + childWidth >= parentWidth) direction = "down";
    } else if (direction === "down") {
        y += speed;
        if (y + childHeight >= parentHeight) direction = "left";
    } else if (direction === "left") {
        x -= speed;
        if (x <= 0) direction = "up";
    } else if (direction === "up") {
        y -= speed;
        if (y <= 0) direction = "right";
    }

    child.style.left = x + "px";
    child.style.top = y + "px";
    child.style.transform = transforms[direction];

    requestAnimationFrame(moveAlongBorder);
}

moveAlongBorder();

const startBtn = document.getElementById('start');
const stopBtn = document.getElementById('stop');
const resetBtn = document.getElementById('reset');
const secondsDisplay = document.getElementById('seconds');

let seconds = 0;
let timer = null;

function updateDisplay() {
    secondsDisplay.textContent = seconds;
}

startBtn.addEventListener('click', () => {
    if (timer) return;
    timer = setInterval(() => {
        seconds++;
        updateDisplay();
    }, 1000);
});

stopBtn.addEventListener('click', () => {
    if (timer) {
        clearInterval(timer);
        timer = null;
    }
});

resetBtn.addEventListener('click', () => {
    clearInterval(timer);
    timer = null;
    seconds = 0;
    updateDisplay();
});


