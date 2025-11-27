const phoneInput = document.getElementById('phone_input');
const phoneButton = document.getElementById('phone_button');
const phoneResult = document.getElementById('phone_result');

const phoneRegex = /^\+996 \d{3} \d{2}-\d{2}-\d{2}$/;

phoneButton.addEventListener('click', () => {
    const phone = phoneInput.value.trim();

    if(phoneRegex.test(phone)) {
        phoneResult.textContent = '✅ Номер валиден';
        phoneResult.style.color = 'green';
    } else {
        phoneResult.textContent = '❌ Номер не валиден';
        phoneResult.style.color = 'red';
    }
});
