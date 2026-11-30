// Scenes

const scenes = {

    // ======================================
    // ========== ENTRANCE -- CLR1 ==========
    // ======================================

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
        text: "Path 01",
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
                nextScene: "CreekPath01"
            },

            {
                text: "Right Path",
                nextScene: "CultPath01"
            },

            {
                text: "Back",
                nextScene: "path01"
            }
        ]
    },

    // =============================================
    // ========== CLR1 LEFT PATH -- CREEK ==========
    // =============================================

    CreekPath01: {
        image: "HorrorPhotos/path01-2.JPEG",
        text: "Path to Creek",
        transition: "normal",
        choices: [
            {
                text: "Forward",
                nextScene: "CreekFork1"
            },

            {
                text: "Back",
                nextScene: "clearing01"
            }
        ]
    },

    CreekFork1: {
        image: "HorrorPhotos/path01-4.JPEG",
        text: "Creek Fork 1",
        transition: "normal",
        choices: [
            {
                text: "Left",
                nextScene: "AxeWallScene"
            },
            {
                text: "Right",
                nextScene: "CreekPath02"
            },
            {
                text: "Back",
                nextScene: "CreekPath01"
            }
        ]
    },

    // ========== AXE WALL SCENE ==========

    AxeWallScene: {
        image: "HorrorPhotos/path01-5.JPEG",
        text: "The scene with the wall that you have to break with the axe",
        transition: "normal",
        choices: [
            {
                text: "Break wall",
                nextScene: "TunnelEntrance"
            },
            {
                text: "Back",
                nextScene: "CreekFork1"
            }
        ]
    },

    TunnelEntrance: {
        image: "",
        text: "Tunnel",
        transition: "normal",
        choices: [
            {
                text: "Enter Tunnel",
                nextScene: "TunnelScene1"
            },
            {
                text: "Back",
                nextScene: "AxeWallScene"
            }
        ]
    },

    // ========== CREEK PATH RIGHT ==========

    CreekPath02: {
        image: "HorrorPhotos/path01-6.JPEG",
        text: "Creek Path 2",
        transition: "normal",
        choices: [
            {
                text: "Forward",
                nextScene: "KindnessDeathChoice"
            },
            {
                text: "Right",
                nextScene: "CreekDeadEnd1"
            },
            {
                text: "Back",
                nextScene: "CreekFork1"
            }
        ]
    },

    KindnessDeathChoice: {
        image: "",
        text: "This is where you see your little sister",
        transition: "normal",
        choices: [
            {
                text: "Help",
                nextScene: "AmeliaScene"
            },
            {
                text: "Forward",
                nextScene: "TurnBack"
            },
            {
                text: "Back",
                nextScene: "CreekPath02"
            }
        ]
    },

    TurnBack: {
        image: "",
        text: "Asks you if you wanna turn back",
        transition: "normal",
        choices: [
            {
                text: "Turn Back",
                nextScene: "KindnessDeathChoice"
            },
            {
                text: "Forward",
                nextScene: "LogBridgeFork"
            }
        ]
    },

    // ========== LOG BRIDGE FORK ==========

    LogBridgeFork: {
        image: "",
        text: "Fork with the log bridge",
        transition: "normal",
        choices: [
            {
                text: "Left Across Log Bridge",
                nextScene: "LogBridgeMiniGame"
            },
            {
                text: "Right",
                nextScene: "SleepyGuyTangent"
            },
            {
                text: "Forward",
                nextScene: "CreekPath03"
            },
            {
                text: "Back",
                nextScene: "KindnessDeathChoice"
            }
        ]
    },

    // ========== LOG BRIDGE TANGENT ==========

    LogBridgeMiniGame: {
        image: "",
        text: "This'll be the log bridge mini game",
        transition: "normal",
        choices: [
            {
                text: "Back",
                nextScene: "LogBridgeFork"
            }
        ]
    },

    // ========== EXIT PATH ==========

    CreekPath03: {
        image: "",
        text: "Path to exit",
        transition: "normal",
        choices: [
            {
                text: "Forward",
                nextScene: "CreekPath04"
            },
            {
                text: "Back",
                nextScene: "LogBridgeFork"
            }
        ]
    },

    CreekPath04: {
        image: "",
        text: "Fork where you can catch a glimpse of the spaghetti guy",
        transition: "normal",
        choices: [
            {
                text: "Forward",
                nextScene: "Exit"
            },
            {
                text: "Right",
                nextScene: "GlimpseScene"
            },
            {
                text: "Back",
                nextScene: "CreekPath03"
            }
        ]
    },

    GlimpseScene: {
        image: "",
        text: "Where you can see the spaghetti guy",
        transition: "normal",
        choices: [
            {
                text: "Back",
                nextScene: "CreekPath04"
            }
        ]
    },

    Exit: {
        image: "",
        text: "Exit",
        transition: "normal",
        choices: [
            {
                text: "Leave",
                nextScene: "Ending1"
            },
            {
                text: "Back",
                nextScene: "CreekPath04"
            }
        ]
    },
    
    // ========== SLEEPY GUY TANGENT ==========

    SleepyGuyTangent: {
        image: "",
        text: "Path to sleepy guy",
        transition: "normal",
        choices: [
            {
                text: "Forward",
                nextScene: "SleepyGuy"
            },
            {
                text: "Back",
                nextScene: "LogBridgeFork"
            }
        ]
    },

    SleepyGuy: {
        image: "",
        text: () => {

            if (gameState.sleepyGuyVisits === 1) {
                return "Sleepy guy (Visits: 1)";
            }

            if (gameState.sleepyGuyVisits === 2) {
                return "Sleepy guy (Visits: 2)";
            }

            if (gameState.sleepyGuyVisits === 3) {
                return "Sleepy guy (Visits: 3)";
            }

            return "Sleepy guy (Visits: 4+)";
        },
        transition: "normal",
        choices: [
            {
                text: "Talk to him",
                nextScene: "SleepyGuyDialogue"
            },
            {
                text: "Forward",
                nextScene: "WallPuzzle"
            },
            {
                text: "Back",
                nextScene: "SleepyGuyTangent"
            }
        ]
    },

    WallPuzzle: {
        image: "",
        text: "This is the puzzle to get through the wall into the field",
        transition: "normal",
        choices: [
            {
                text: "Puzzle",
                nextScene: "WallPuzzlePuzzle"
            },
            {
                text: "Back",
                nextScene: "SleepyGuy"
            }
        ]
    },

    // ========== HELP AMELIA ==========

    // =============================================
    // ========== CLR1 RIGHT PATH -- CULT ==========
    // =============================================

    CultPath01: {
        image: "HorrorPhotos/path01-5.JPEG",
        text: "Cult Path 1",
        transition: "normal",
        choices: [
            {
                text: "Forward",
                nextScene: "CultPathCampfire"
            },
            {
                text: "Right",
                nextScene: "CultPathDeadEnd1"
            },
            {
                text: "Back",
                nextScene: "clearing01"
            }
        ]
    },

    CultPathCampfire: {
        image: "HorrorPhotos/path01-6.JPEG",
        text: "Cult Path Campfire Scene",
        transition: "normal",
        choices: [
            {
                text: "Forward",
                nextScene: "CultPathDeadEnd2"
            },
            {
                text: "Back",
                nextScene: "CultPath01"
            }
        ]
    },

    // ========== CULT DEAD ENDS ==========

    CultPathDeadEnd1: {
        image: "HorrorPhotos/path01-7.JPEG",
        text: "Cult Path Dead End 1",
        transition: "normal",
        choices: [
            {
                text: "Back",
                nextScene: "CultPath01"
            }
        ]
    },

    CultPathDeadEnd2: {
        image: "HorrorPhotos/path01-8.JPEG",
        text: "Cult Path Dead End 2",
        transition: "normal",
        choices: [
            {
                text: "Back",
                nextScene: "CultPathCampfire"
            }
        ]
    }
};

// Game State

const gameState = {
    sleepyGuyVisits: 0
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

//const footsteps = new Audio("Audio/footsteps.mp3");
//footsteps.volume = 0.3;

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

function visitScene(sceneId) {

    if (sceneId === "SleepyGuy") {
        gameState.sleepyGuyVisits++;
    }

}

function loadScene(sceneId) {

    const scene = scenes[sceneId];

    // Check for game state changes

    visitScene(sceneId);

    // Load scene
    
    sceneText.classList.remove("fade-visible");
    sceneText.classList.add("fade-hidden");

    choicesDiv.classList.remove("fade-visible");
    choicesDiv.classList.add("fade-hidden");

    sceneScreen.style.backgroundImage = `url(${scene.image})`;

    sceneText.textContent =
        typeof scene.text === "function"
            ? scene.text()
            : scene.text;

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
