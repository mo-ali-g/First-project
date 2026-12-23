
let video = document.querySelector("#aass");
let music = document.querySelector("#introMusic");


document.getElementById("Pause").addEventListener("click", function () {


    if (video.paused) {
        video.play();
        music.play();
        document.getElementById("Pause").textContent = "▶ توقيف ";
    } else {
        video.pause();
        music.pause();
        document.getElementById("Pause").textContent = " ⏸ تشغيل ";
    }
});







