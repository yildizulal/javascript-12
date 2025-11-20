const button = document.querySelector('button');
const close = document.querySelector('.close');
const videoContainer = document.querySelector('.videoContainer');
const video = document.querySelector('video');


button.addEventListener('click', () => {
    videoContainer.classList.remove('active');
})

close.addEventListener('click', () => {
    videoContainer.classList.add('active');
    video.pause();
    video.currentTime = 0;
})