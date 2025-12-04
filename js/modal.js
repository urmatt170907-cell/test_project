const modal = document.querySelector('.modal');
const modalClose = document.querySelector('.modal_close');

const openModal = () => {
    modal.style.display = 'block';
    document.body.style.overflow = 'hidden';
};

const closeModal = () => {
    modal.style.display = 'none';
    document.body.style.overflow = '';
};

modalClose.addEventListener('click', closeModal);

let modalShown = false;

const showModalOnScroll = () => {
    if (window.innerHeight + window.scrollY >= document.body.offsetHeight - 1) {
        if (!modalShown) {
            openModal();
            modalShown = true;
            window.removeEventListener('scroll', showModalOnScroll);
        }
    }
};

window.addEventListener('scroll', showModalOnScroll);

setTimeout(() => {
    if (!modalShown) {
        openModal();
        modalShown = true;
    }
}, 10000);

