const noBtn = document.getElementById("no");
const yesBtn = document.getElementById("yes");

/* ---------- MUSIC ---------- */
const music = document.createElement("audio");
music.src = "song.mp3";
music.loop = true;
music.volume = 0.8;
document.body.appendChild(music);

/* ---------- NO BUTTON COMMENTS ---------- */
const noTexts = [
  "No 🙈",
  "sorry gurl 🤣",
  "ion think you got any choice 👎",
  "no nochalantness here 🤓",
  "bss krr bhai😭",
  "i know you want to 😋 ",
  "yeah doing too much now😈",
  "krde yes madarchod 😭",
  "Say yes chal bht hua( ye last wala hai) 😔"
];

let noIndex = 0;

/* ---------- HEARTS (BOTH SCREENS) ---------- */
function createHeart() {
  const heart = document.createElement("div");
  heart.innerHTML = "💖";
  heart.style.position = "fixed";
  heart.style.left = Math.random() * 100 + "vw";
  heart.style.bottom = "-20px";
  heart.style.fontSize = Math.random() * 20 + 20 + "px";
  heart.style.opacity = Math.random();
  heart.style.animation = "floatUp 5s linear forwards";
  heart.style.zIndex = 1;

  document.body.appendChild(heart);
  setTimeout(() => heart.remove(), 5000);
}

// hearts on first screen
setInterval(createHeart, 600);

/* ---------- NO BUTTON ESCAPE ---------- */
noBtn.addEventListener("mouseenter", () => {
  // change text
  noBtn.textContent = noTexts[noIndex];
  noIndex = (noIndex + 1) % noTexts.length;

  // escape
  noBtn.style.position = "fixed";

  const padding = 20;
  const maxX = window.innerWidth - noBtn.offsetWidth - padding;
  const maxY = window.innerHeight - noBtn.offsetHeight - padding;

  noBtn.style.left = Math.random() * maxX + "px";
  noBtn.style.top = Math.random() * maxY + "px";
});

/* ---------- YES BUTTON ---------- */
yesBtn.addEventListener("click", () => {
  music.play();

  document.body.innerHTML = `
    <style>
      @keyframes floatUp {
        from { transform: translateY(0); opacity: 1; }
        to { transform: translateY(-100vh); opacity: 0; }
      }
    </style>

    <div style="
      height:100vh;
      width:100%;
      display:flex;
      justify-content:center;
      align-items:center;
      background:linear-gradient(135deg, #ffdde1, #ee9ca7);
      font-family:'Poppins', sans-serif;
      overflow:hidden;
    ">
      <div style="
        background:rgba(255,255,255,0.65);
        padding:50px 40px;
        border-radius:25px;
        text-align:center;
        max-width:450px;
        width:90%;
        box-shadow:0 20px 40px rgba(0,0,0,0.15);
      ">
        <h1 style="
          font-family:'Pacifico', cursive;
          font-size:46px;
          color:#c9184a;
          margin-bottom:15px;
        ">
          YAYAYYAY💖
        </h1>

        <p style="font-size:20px; color:#6a040f; margin-bottom:20px;">
          HIGHKEY KNEW YOU WONT SAY NO BUHAHHAHA😛🥰
        </p>

        <p style="font-size:18px; color:#6a040f; line-height:1.6;">
          HAPPY VALENTINE'S DAY, <b>KESARRR</b> 🌹  
          <br><br>
          CANT WAIT TO MEET YOU AGAIN 😔✨
        </p>
      </div>
    </div>
  `;

  setInterval(createHeart, 400);
});
