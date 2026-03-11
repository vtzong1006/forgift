function showLetter() {
    const letter = document.getElementById("letter");
    const btn = document.querySelector(".btn");
    const subtitle = document.getElementById("subtitle");

    letter.style.display = "block";

    btn.style.display = "none";
    subtitle.style.innerText = "❤️";

    const heart = document.getElementById("heartIcon");
    heart.style.animationDuration = "0.6s";
    const music = document.getElementById("loveMusic");
    music.loop = true;
    music.play();

    const container = document.getElementById("balloon-container");
    for (let i = 0; i < 50; i++){
        const balloon = document.createElement("div");
        balloon.classList.add("balloon");
        balloon.innerHTML = "💖";

        balloon.style.left = Math.random() * 100 + "vw";
        balloon.style.fontSize = Math.random() * 40 + 20 + "px";
        balloon.style.animationDuration = Math.random() * 3 + 3 + "s";

        container.appendChild(balloon);

        setTimeout(() => {
            balloon.remove();
        }, 6000);
    }
}

console.log("Hey, 這裡藏著一個愛妳的人寫的代碼唷！");