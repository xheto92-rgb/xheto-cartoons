const video = document.querySelector("video");

/* PLAY */

window.addEventListener("load", () => {

    video.play();

});

/* EFECTO ENCENDIDO */

window.addEventListener("load", () => {

    const tv = document.querySelector(".tv");

    tv.style.transform = "scale(0.7)";
    tv.style.opacity = "0";

    setTimeout(() => {

        tv.style.transition = "1s";

        tv.style.transform = "scale(1)";
        tv.style.opacity = "1";

    },200);

});

/* FULLSCREEN */

video.addEventListener("dblclick", () => {

    if(video.requestFullscreen){

        video.requestFullscreen();

    }

});