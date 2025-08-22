const canvas = document.getElementById("gameCanvas");
const ctx = canvas.getContext("2d");
canvas.width = 500;
canvas.height = 600;

let player, vines, obstacles, score, gameOver;

function init() {
  player = { x: 250, y: 300, r: 20, vy: 0, onVine: true };
  vines = [{ x: 250, y: 0 }];
  obstacles = [];
  score = 0;
  gameOver = false;
  document.getElementById("gameOver").style.display = "none";
  requestAnimationFrame(update);
}

function spawnObstacle() {
  obstacles.push({ x: Math.random() * 460, y: -20, w: 40, h: 20, speed: 3 });
}

function update() {
  if (gameOver) return;

  ctx.clearRect(0, 0, canvas.width, canvas.height);

  // Draw vines
  ctx.strokeStyle = "brown";
  ctx.lineWidth = 4;
  vines.forEach(v => {
    ctx.beginPath();
    ctx.moveTo(v.x, v.y);
    ctx.lineTo(player.x, player.y);
    ctx.stroke();
  });

  // Player
  ctx.beginPath();
  ctx.fillStyle = "orange";
  ctx.arc(player.x, player.y, player.r, 0, Math.PI * 2);
  ctx.fill();

  // Gravity effect
  if (!player.onVine) {
    player.vy += 0.5;
    player.y += player.vy;
    if (player.y > canvas.height) endGame();
  }

  // Obstacles
  obstacles.forEach((o, i) => {
    o.y += o.speed;
    ctx.fillStyle = "green";
    ctx.fillRect(o.x, o.y, o.w, o.h);
    if (checkCollision(player, o)) endGame();
    if (o.y > canvas.height) obstacles.splice(i, 1);
  });

  // Score
  score++;
  ctx.fillStyle = "white";
  ctx.font = "20px Arial";
  ctx.fillText("Score: " + score, 20, 30);

  if (Math.random() < 0.02) spawnObstacle();

  requestAnimationFrame(update);
}

function checkCollision(p, o) {
  return p.x + p.r > o.x && p.x - p.r < o.x + o.w && p.y + p.r > o.y && p.y - p.r < o.y + o.h;
}

function endGame() {
  gameOver = true;
  document.getElementById("gameOver").style.display = "block";
}

function restartGame() {
  init();
}

window.addEventListener("keydown", e => {
  if (e.key === " ") {
    if (player.onVine) {
      player.onVine = false;
      player.vy = -10;
    } else {
      player.onVine = true;
      player.vy = 0;
    }
  }
});

init();
