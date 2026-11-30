// Scenes

const scenes = {

    entrance: {

        image: "HorrorPhotos/entrance.JPEG",
        text: "Idk something scary",
        transition: "normal",
        choices: [
            {
                text: "Forward",
                nextScene: "path01"
            }
        ]

    },

    path01: {
        image: "HorrorPhotos/path01-1.JPEG",
        transition: "normal",
        choices: [
            {
                text: "Forward",
                nextScene: "clearing01Transition"
            },

            {
                text: "Back",
                nextScene: "entrance"
            }
        ]

    },

    clearing01Transition: {
        image: "HorrorPhotos/clearing01.JPEG",
        text: "transition shot",
        autoNextScene: "clearing01",
        autoNextDelay: 2000,
        choices: [],
        transition: "longFade"
    },

    clearing01: {
        image: "HorrorPhotos/clearing01.JPEG",
        text: "actual clearing shot",
        transition: "longFade",
        choices: [
            {
                text: "Left Path",
                nextScene: "leftPath01"
            },

            {
                text: "Right Path",
                nextScene: "rightPath01"
            }
        ]
    },

    leftPath01: {
        image: "HorrorPhotos/path01-2.JPEG",
        text: "Some text",
        transition: "normal",
        choices: [
            {
                text: "Forward",
                nextScene: "leftPath02"
            },

            {
                text: "Back",
                nextScene: "clearing"
            }
        ]
    },

    rightPath01: {
        image: "HorrorPhotos/path01-3.JPEG",
        text: "Some text",
        transition: "normal",
        choices: [
            {
                text: "Forward",
                nextScene: "rightPath02"
            },
            {
                text: "Back",
                nextScene: "clearing"
            }
        ]
    },

    leftPath02: {
        image: "HorrorPhotos/path01-4.JPEG",
        text: "Some text",
        transition: "normal",
        choices: [
            {
                text: "Forward",
                nextScene: "ending01"
            },
            {
                text: "Back",
                nextScene: "leftPath01"
            }
        ]
    },

    rightPath02: {
        image: "HorrorPhotos/path01-5.JPEG",
        text: "Some text",
        transition: "normal",
        choices: [
            {
                text: "Forward",
                nextScene: "ending02"
            },
            {
                text: "Back",
                nextScene: "rightPath01"
            }
        ]
    },

    ending01: {
        image: "HorrorPhotos/path01-7.JPEG",
        text: "Ending 1",
        transition: "normal",
        choices: [
            {
                text: "Try Again",
                nextScene: "title"
            }
        ]
    },

    ending02: {
        image: "HorrorPhotos/path01-8.JPEG",
        text: "Ending 2",
        transition: "normal",
        choices: [
            {
                text: "Try Again",
                nextScene: "title"
            }
        ]
    }
};

// DOM Elements

const startBtn = document.getElementById("start-btn");
const optionsBtn = document.getElementById("options-btn");
const creditsBtn = document.getElementById("credits-btn");
const titleScreen = document.getElementById("title-screen");
const gameScreen = document.getElementById("game-screen");

const sceneImage = document.getElementById("scene-image");
const sceneText = document.getElementById("scene-text");
const choicesDiv = document.getElementById("choices");

const modal = document.getElementById("modal");
const modalTitle = document.getElementById("modal-title");
const modalBody = document.getElementById("modal-body");
const closeModal = document.getElementById("close-modal");

const pathChoices = document.getElementById("path-choices");

const clickSound = new Audio("Audio/mouseClick.mp3");
clickSound.volume = 0.6;

const fade = document.getElementById("fade");

const sceneScreen = document.getElementById("scene-screen");



// Audio

let audio = new Audio('Audio/HorrorGameThemeTest.mp3');
audio.loop = true;

function playLoop() {
    audio.play().catch(e => console.error(e));
}
document.body.addEventListener('click', playLoop);



// Event Listeners

startBtn.addEventListener("click", () => {

    clickSound.currentTime = 0;
    clickSound.play();

    titleScreen.classList.add("hidden");

    gameScreen.classList.remove("hidden");

    transitionToScene("entrance");
    document.getElementById("scene-screen").requestFullscreen();
});

closeModal.addEventListener("click", () => {

    clickSound.currentTime = 0;
    clickSound.play();

    modal.classList.remove("show");

    setTimeout(() => {
        modal.classList.add("hidden");
    }, 400);

});

creditsBtn.addEventListener("click", () => {

    clickSound.currentTime = 0;
    clickSound.play();

    modalTitle.textContent = "Credits";

    modalBody.innerHTML = `
        <p>credits</p>
    `;

    modal.classList.remove("hidden");
    modal.classList.add("show");

});

optionsBtn.addEventListener("click", () => {

    clickSound.currentTime = 0;
    clickSound.play();

    modalTitle.textContent = "Options";

    modalBody.innerHTML = `
        <p>Music Volume</p>

        <input type="range" min="0" max="100" value="30" id="volume-slider">
        `;

    modal.classList.remove("hidden");
    modal.classList.add("show");

    const slider = document.getElementById("volume-slider");

    slider.addEventListener("input", () => {

        audio.volume =
            slider.value / 100;

    });

});


// Functions

function transitionToScene(sceneId) {

    if (sceneId === "title") {
        returnToTitle();
        return;
    }

    const scene = scenes[sceneId];

    switch(scene.transition) {

        case "jumpscare":
            jumpscareTransition(sceneId);
            break;

        case "longPause":
            longPauseTransition(sceneId);
            break;

        case "quick":
            quickTransition(sceneId);
            break;

        case "longFade":
            longFadeTransition(sceneId);
            break;

        case "drift":
            driftTransition(sceneId);
            break;

        case "echo":
            echoTransition(sceneId);
            break;

        case "normal":
        default:
            normalTransition(sceneId);
            break;
    }
}

function normalTransition(sceneId) {

    fade.classList.add("active");

    setTimeout(() => {

        loadScene(sceneId);

        fade.classList.remove("active");

    }, 800);

}

function loadScene(sceneId) {

    const scene = scenes[sceneId];
    
    sceneText.classList.remove("fade-visible");
    sceneText.classList.add("fade-hidden");

    choicesDiv.classList.remove("fade-visible");
    choicesDiv.classList.add("fade-hidden");

    sceneScreen.style.backgroundImage = `url(${scene.image})`;

    sceneText.textContent = scene.text;

    choicesDiv.innerHTML = "";
    pathChoices.innerHTML = "";

    scene.choices.forEach(choice => {

        const button = document.createElement("button");

        button.textContent = choice.text;

        button.addEventListener("click", () => {
            transitionToScene(choice.nextScene);
        });

        choicesDiv.appendChild(button);

    });

    setTimeout(() => {
        sceneText.classList.remove("fade-hidden");
        sceneText.classList.add("fade-visible");
    }, 300);

    setTimeout(() => {
        choicesDiv.classList.remove("fade-hidden");
        choicesDiv.classList.add("fade-visible");
    }, 600);

    if (scene.autoNextScene) {

        setTimeout(() => {

            transitionToScene(scene.autoNextScene);

        }, scene.autoNextDelay || 1000);

    }
}

function returnToTitle() {

    fade.classList.add("active");

    setTimeout(() => {

        gameScreen.classList.add("hidden");
        titleScreen.classList.remove("hidden");

        fade.classList.remove("active");

    }, 800);

}

// Special Functions

function jumpscareTransition(sceneId) {

    fade.classList.add("active");

    setTimeout(() => {

        loadScene(sceneId);

        fade.style.transition = "none";
        fade.classList.remove("active");

        setTimeout(() => {
            fade.style.transition = "opacity 0.8s ease";
        }, 10);

    }, 2500);

}

function longPauseTransition(sceneId) {

    fade.classList.add("active");

    setTimeout(() => {

        loadScene(sceneId);

        fade.classList.remove("active");

    }, 2500);

}

function quickTransition(sceneId) {

    fade.classList.add("active");

    setTimeout(() => {

        loadScene(sceneId);

        fade.classList.remove("active");

    }, 300);

}

function longFadeTransition(sceneId) {

    fade.style.transition = "opacity 2s ease";

    fade.classList.add("active");

    setTimeout(() => {

        loadScene(sceneId);

        fade.classList.remove("active");

        setTimeout(() => {
            fade.style.transition = "opacity 0.8s ease";
        }, 2000);

    }, 2000);

}

function driftTransition(sceneId) {

    fade.classList.add("active");

    setTimeout(() => {

        loadScene(sceneId);

    }, 3000);

    setTimeout(() => {

        fade.classList.remove("active");

    }, 3800);

}

function echoTransition(sceneId) {

    fade.classList.add("active");

    setTimeout(() => {

        loadScene(sceneId);

        fade.classList.remove("active");

        setTimeout(() => {

            fade.classList.add("active");

            setTimeout(() => {

                fade.classList.remove("active");

            }, 150);

        }, 100);

    }, 800);

}
