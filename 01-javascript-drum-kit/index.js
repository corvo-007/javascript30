document.addEventListener('keydown', (event) => {
    let audio = document.querySelector(`audio[data-key="${event.key}"]`);
    if (!audio) {
        return;
    }

    audio.currentTime = 0;
    audio.play();

    let key = document.querySelector(`div[data-key="${event.key}"]`);
    key.classList.add('playing');
});

const keys = document.querySelectorAll('.key');
keys.forEach(key => {
    key.addEventListener('transitionend', (event) => {
        if (event.propertyName !== 'transform') {
            return;
        }
        key.classList.remove('playing');
    });
});
