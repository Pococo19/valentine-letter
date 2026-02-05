// Elements
const envelope = document.getElementById("envelope-container");
const letter = document.getElementById("letter-container");
const noBtn = document.querySelector(".no-btn");
const yesBtn = document.querySelector(".btn[alt='Yes']");

const title = document.getElementById("letter-title");
const catImg = document.getElementById("letter-cat");
const buttons = document.getElementById("letter-buttons");
const finalText = document.getElementById("final-text");

let stage = 1;
let yesScale = 1;
let noScale = 1;

// Click Envelope

envelope.addEventListener("click", () => {
    envelope.style.display = "none";
    letter.style.display = "flex";

    setTimeout( () => {
        document.querySelector(".letter-window").classList.add("open");
    },50);
});

// Stage 1: Escaping NO button

noBtn.addEventListener("mouseover", () => {
    if (stage !== 1) return;
    
    const min = 200;
    const max = 200;

    const distance = Math.random() * (max - min) + min;
    const angle = Math.random() * Math.PI * 2;

    const moveX = Math.cos(angle) * distance;
    const moveY = Math.sin(angle) * distance;

    noBtn.style.transition = "transform 0.3s ease";
    noBtn.style.transform = `translate(${moveX}px, ${moveY}px)`;
});

// Stage 2: Growing YES button

noBtn.addEventListener("click", () => {
    if (stage !== 2) return;
    
    // Change cat image to oh.PNG
    catImg.src = "uh.jpg";
    
    yesScale += 0.2;

    if (yesBtn.style.position !== "fixed") {
        yesBtn.style.position = "fixed";
        yesBtn.style.top = "50%";
        yesBtn.style.left = "50%";
        yesBtn.style.transform = `translate(-50%, -50%) scale(${yesScale})`;
    }else{
        yesBtn.style.transform = `translate(-50%, -50%) scale(${yesScale})`;
    }
});

// YES is clicked

yesBtn.addEventListener("click", () => {
    if (stage === 1) {
        // Move to stage 2
        stage = 2;
        
        // Change the title for stage 2
        title.textContent = "Will you be my Valentine?";
        if (noScale == 1) {
            catImg.src = "valentine.jpg";
        } else {
            catImg.src = "cat_heart.gif";
        }

        // Reset NO button position
        noBtn.style.transform = "translate(0, 0)";
        noBtn.style.cursor = "pointer";
        
        // Reset YES button
        yesBtn.style.position = "relative";
        yesBtn.style.transformOrigin = "center center";
        yesBtn.style.transition = "transform 0.3s ease";
        yesBtn.style.transform = "scale(1)";
        
        yesScale = 1;
        noScale = 0;
        
    } else if (stage === 2) {
        // Final stage
        title.textContent = "Yippeeee!";
        catImg.src = "cat_dance.gif";
        document.querySelector(".letter-window").classList.add("final");
        buttons.style.display = "none";
        finalText.style.display = "block";
    }
});
