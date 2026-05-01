let player = document.getElementById("player");
let game = document.getElementById("game");
let scoreText = document.getElementById("score");

let playerX = 180;
let score = 0;

document.addEventListener("keydown", function(e) {
  if (e.key === "ArrowLeft" && playerX > 0) {
    playerX -= 20;
  }
  if (e.key === "ArrowRight" && playerX < 360) {
    playerX += 20;
  }
  if (e.key === " ") {
    shoot();
  }
  player.style.left = playerX + "px";
});

function shoot() {
  let bullet = document.createElement("div");
  bullet.classList.add("bullet");
  bullet.style.left = playerX + 18 + "px";
  bullet.style.bottom = "50px";
  game.appendChild(bullet);

  let bulletInterval = setInterval(() => {
    bullet.style.bottom = parseInt(bullet.style.bottom) + 10 + "px";

    let enemies = document.querySelectorAll(".enemy");
    enemies.forEach(enemy => {
      if (collision(bullet, enemy)) {
        enemy.remove();
        bullet.remove();
        clearInterval(bulletInterval);
        score++;
        scoreText.innerText = score;
      }
    });

    if (parseInt(bullet.style.bottom) > 500) {
      bullet.remove();
      clearInterval(bulletInterval);
    }
  }, 30);
}

function createEnemy() {
  let enemy = document.createElement("div");
  enemy.classList.add("enemy");
  enemy.style.left = Math.random() * 360 + "px";
  game.appendChild(enemy);

  let enemyInterval = setInterval(() => {
    enemy.style.top = enemy.offsetTop + 5 + "px";

    if (collision(enemy, player)) {
      alert("💀 Game Over! Score: " + score);
      location.reload();
    }

    if (enemy.offsetTop > 500) {
      enemy.remove();
      clearInterval(enemyInterval);
    }
  }, 50);
}

function collision(a, b) {
  let r1 = a.getBoundingClientRect();
  let r2 = b.getBoundingClientRect();
  return !(r1.top > r2.bottom ||
           r1.bottom < r2.top ||
           r1.left > r2.right ||
           r1.right < r2.left);
}

setInterval(createEnemy, 1500);
