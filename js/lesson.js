document.addEventListener('DOMContentLoaded', () => {

    const phoneInput = document.getElementById('phone_input');
    const phoneButton = document.getElementById('phone_button');
    const phoneResult = document.getElementById('phone_result');

    if (phoneInput && phoneButton && phoneResult) {
        const phoneRegex = /^\+996 \d{3} \d{2}-\d{2}-\d{2}$/;

        phoneButton.addEventListener('click', () => {
            const phone = phoneInput.value.trim();
            if (phoneRegex.test(phone)) {
                phoneResult.textContent = '✅ Номер валиден';
                phoneResult.style.color = 'green';
            } else {
                phoneResult.textContent = '❌ Номер не валиден';
                phoneResult.style.color = 'red';
            }
        });
    }

    const tabBlocks = document.querySelectorAll('.tab_content_block');
    const tabItems = document.querySelectorAll('.tab_content_item');
    const tabItemsParent = document.querySelector('.tab_content_items');

    function hideBlocks() {
        tabBlocks.forEach(block => {
            block.style.display = 'none';
        });
        tabItems.forEach(tab => {
            tab.classList.remove('tab_content_item_active');
        });
    }

    function showBlock(index = 0) {
        tabBlocks[index].style.display = 'block';
        tabItems[index].classList.add('tab_content_item_active');
    }

    hideBlocks();
    showBlock(0);

    tabItemsParent.addEventListener('click', (event) => {
        if (event.target.classList.contains('tab_content_item')) {

            tabItems.forEach((tab, index) => {
                if (event.target === tab) {
                    hideBlocks();
                    showBlock(index);
                }
            });

        }
    });

    const btnPrev = document.getElementById('btn-prev');
    const btnNext = document.getElementById('btn-next');
    const card = document.querySelector('.card');

    const cards = [
        { img: "https://via.placeholder.com/300x200?text=1", title: "Card 1" },
        { img: "https://via.placeholder.com/300x200?text=2", title: "Card 2" },
        { img: "https://via.placeholder.com/300x200?text=3", title: "Card 3" }
    ];

    let currentIndex = 0;

    function updateCard() {
        if (!card) return;
        card.innerHTML = `
            <img src="${cards[currentIndex].img}" style="width:100%;border-radius:10px">
            <h3 style="text-align:center;margin-top:10px">${cards[currentIndex].title}</h3>
        `;
    }

    updateCard();

    btnNext.addEventListener('click', () => {
        currentIndex = (currentIndex + 1) % cards.length;
        updateCard();
    });

    btnPrev.addEventListener('click', () => {
        currentIndex = (currentIndex - 1 + cards.length) % cards.length;
        updateCard();
    });

    setInterval(() => {
        currentIndex = (currentIndex + 1) % cards.length;
        updateCard();
    }, 5000);

    const modal = document.querySelector('.modal');
    const modalCloseBtn = document.querySelector('.modal_close');

    const openModal = () => {
        modal.style.display = 'block';
        document.body.style.overflow = 'hidden';
    };

    const closeModal = () => {
        modal.style.display = 'none';
        document.body.style.overflow = '';
    };

    modalCloseBtn.addEventListener('click', closeModal);

    modal.addEventListener('click', (e) => {
        if (e.target === modal) closeModal();
    });

    let modalShown = false;

    const onScrollShowModalOnce = () => {
        const scrolledToBottom =
            window.innerHeight + window.pageYOffset >= document.documentElement.scrollHeight - 1;

        if (scrolledToBottom && !modalShown) {
            openModal();
            modalShown = true;
            window.removeEventListener('scroll', onScrollShowModalOnce);
        }
    };

    window.addEventListener('scroll', onScrollShowModalOnce);

    setTimeout(() => {
        if (!modalShown) {
            openModal();
            modalShown = true;
            window.removeEventListener('scroll', onScrollShowModalOnce);
        }
    }, 10000);
});

const tabBlocks = document.querySelectorAll('.tab_content_block');
const tabItems = document.querySelectorAll('.tab_content_item');
const tabItemsParent = document.querySelector('.tab_content_items');

if (tabBlocks.length && tabItems.length && tabItemsParent) {

    let currentTabIndex = 0;
    let autoIntervalId = null;
    const AUTO_DELAY = 5000;

    function hideBlocks() {
        tabBlocks.forEach(block => block.style.display = 'none');
        tabItems.forEach(tab => tab.classList.remove('tab_content_item_active'));
    }

    function showBlock(index = 0) {
        if (index < 0) index = 0;
        if (index >= tabBlocks.length) index = tabBlocks.length - 1;

        hideBlocks();
        tabBlocks[index].style.display = 'block';
        tabItems[index].classList.add('tab_content_item_active');

        currentTabIndex = index;
    }

    showBlock(0);

    tabItemsParent.addEventListener('click', (event) => {
        const target = event.target;
        if (target.classList.contains('tab_content_item')) {
            tabItems.forEach((tab, idx) => {
                if (tab === target) {
                    showBlock(idx);
                    resetAutoPlay();
                }
            });
        }
    });

    function showNextTab() {
        const next = (currentTabIndex + 1) % tabBlocks.length;
        showBlock(next);
    }

    function startAutoPlay() {
        stopAutoPlay(); // защита от дублирования
        autoIntervalId = setInterval(showNextTab, AUTO_DELAY);
    }

    function stopAutoPlay() {
        if (autoIntervalId !== null) {
            clearInterval(autoIntervalId);
            autoIntervalId = null;
        }
    }

    function resetAutoPlay() {
        stopAutoPlay();
        startAutoPlay();
    }

    tabItemsParent.addEventListener('mouseenter', stopAutoPlay);
    tabItemsParent.addEventListener('mouseleave', startAutoPlay);

    startAutoPlay();
}



document.addEventListener('DOMContentLoaded', () => {
    const som = document.getElementById('som');
    const usd = document.getElementById('usd');
    const eur = document.getElementById('eur');

    if (!som || !usd || !eur) {
        console.error('Converter inputs not found. Проверить id полей: som, usd, eur');
        return;
    }

    const usdRate = 87;
    const eurRate = 95;

    let isUpdating = false;

    function fmt(n) {
        return Number.isFinite(n) ? +n.toFixed(2) : '';
    }

    function convertFromSom() {
        if (isUpdating) return;
        isUpdating = true;
        const v = parseFloat(som.value);
        if (isNaN(v)) {
            usd.value = eur.value = '';
        } else {
            usd.value = fmt(v / usdRate);
            eur.value = fmt(v / eurRate);
        }
        isUpdating = false;
    }

    function convertFromUsd() {
        if (isUpdating) return;
        isUpdating = true;
        const v = parseFloat(usd.value);
        if (isNaN(v)) {
            som.value = eur.value = '';
        } else {
            const s = v * usdRate;
            som.value = fmt(s);
            eur.value = fmt(s / eurRate);
        }
        isUpdating = false;
    }

    function convertFromEur() {
        if (isUpdating) return;
        isUpdating = true;
        const v = parseFloat(eur.value);
        if (isNaN(v)) {
            som.value = usd.value = '';
        } else {
            const s = v * eurRate;
            som.value = fmt(s);
            usd.value = fmt(s / usdRate);
        }
        isUpdating = false;
    }

    som.addEventListener('input', convertFromSom);
    usd.addEventListener('input', convertFromUsd);
    eur.addEventListener('input', convertFromEur);
});