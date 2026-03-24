const dragon = document.getElementById("dragon");
const obstacle = document.getElementById("obstacle");

let score = 0;
let scoreDisplay = document.getElementById("score");

// Jump function
function jump() {
    if (!dragon.classList.contains("jump")) {
        dragon.classList.add("jump");

        setTimeout(() => {
            dragon.classList.remove("jump");
        }, 1200); // ✅ FIXED timing (match CSS)
    }
}

// Space key
document.addEventListener("keydown", function (e) {
    if (e.key === " " || e.code === "Space") {
        e.preventDefault();
        jump();
    }
});

// Score increase
let scoreInterval = setInterval(function () {
    score++;
    scoreDisplay.innerText = "Score: " + score;
}, 200);

// Collision detection
let isAlive = setInterval(function () {

    let dragonRect = dragon.getBoundingClientRect();
    let obstacleRect = obstacle.getBoundingClientRect();

    // ✅ FINAL FIXED COLLISION
    if (
        dragonRect.right - 25 > obstacleRect.left &&
        dragonRect.left + 25 < obstacleRect.right &&
        dragonRect.bottom - 50 > obstacleRect.top + 10
    ) {
        alert("Game Over! 💀");

        clearInterval(scoreInterval);
        clearInterval(isAlive);

        // Reset score
        score = 0;
        scoreDisplay.innerText = "Score: 0";

        // Stop obstacle
        obstacle.style.animation = "none";
        obstacle.style.left = "900px";

        setTimeout(() => {

            // Restart obstacle (match your CSS speed!)
            obstacle.style.animation = "moveObstacle 3s linear infinite";

            // Restart score
            scoreInterval = setInterval(function () {
                score++;
                scoreDisplay.innerText = "Score: " + score;
            }, 200);

            // Restart collision detection
            isAlive = setInterval(arguments.callee, 10);

        }, 1000);
    }

}, 10);