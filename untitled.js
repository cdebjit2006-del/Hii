const noBtn = document.getElementById("noBtn");
const yesBtn = document.getElementById("yesBtn");

// No button runs away 😜
noBtn.addEventListener("mouseover", () => {
    const x = Math.random() * (window.innerWidth - 120);
    const y = Math.random() * (window.innerHeight - 50);
    noBtn.style.position = "absolute";
    noBtn.style.left = x + "px";
    noBtn.style.top = y + "px";
});

// Yes button surprise 💘
yesBtn.addEventListener("click", () => {
    document.body.innerHTML = `
        <div style="text-align:center; padding-top:30vh;">
            <h1 style="color:#ff3366;">YAYYY 🥰</h1>
            <h2>Tuli, you just made me the happiest 💖</h2>
            <p>I promise to keep you smiling always 🌸</p>
        </div>
    `;
});

// Floating hearts 💕
setInterval(() => {
    const heart = document.createElement("div");
    heart.className = "heart";
    heart.innerHTML = "❤️";
    heart.style.left = Math.random() * 100 + "vw";
    heart.style.fontSize = Math.random() * 20 + 15 + "px";
    document.body.appendChild(heart);

    setTimeout(() => {
        heart.remove();
    }, 5000);
}, 300);