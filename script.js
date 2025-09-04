document.addEventListener('DOMContentLoaded', () => {
    const switchButton = document.getElementById('switch');
    const bulb = document.getElementById('bulb');

    switchButton.addEventListener('click', () => {
        switchButton.classList.toggle('on');
        bulb.classList.toggle('on');
    });
});
