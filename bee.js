document.addEventListener("DOMContentLoaded", () => {
    const beeImage = document.getElementById('beeSprite');

    if (beeImage.complete) {
        initBee(beeImage);
    } else {
        beeImage.onload = () => initBee(beeImage);
    }
});

function initBee(imgElement) {
    const fullWidth = imgElement.naturalWidth;
    const height = imgElement.naturalHeight;
    const halfWidth = fullWidth / 2;

    const container = imgElement.parentElement;
    container.style.width = `${halfWidth}px`;
    container.style.height = `${height}px`;

    swapSprite(imgElement, halfWidth);
}

function swapSprite(imgElement, offset) {

    let showLeft = true;

    setInterval(() => {
        if (showLeft) {
            imgElement.style.left = `-${offset}px`;
        } else {
            imgElement.style.left = '0px';
        }

        showLeft = !showLeft;

    }, 50);
}