// Bagian Melisa
let player;
let items = [];
let particles = [];

let maxPoint = 5; // POINT MAKSIMUM

let questions = [
  { q: "Tangkap Zat Asam Lemah!", answer: "asamLemah" },
  { q: "Tangkap Zat Asam Kuat!", answer: "asamKuat" },
  { q: "Tangkap Zat Basa Lemah!", answer: "basaLemah" },
  { q: "Tangkap Zat Basa Kuat!", answer: "basaKuat" },
  { q: "Tangkap Zat Netral!", answer: "netral" },
  { q: "Tangkap zat dengan pH < 7!", answer: "asam" },
  { q: "Tangkap zat dengan pH > 7!", answer: "basa" },
  { q: "Tangkap zat dengan pH = 7!", answer: "netral" }
];

let substances = [
  // ================= ASAM KUAT =================
  { name: "HCl", type: "asamKuat" },
  { name: "H2SO4", type: "asamKuat" },
  { name: "HNO3", type: "asamKuat" },
  { name: "HBr", type: "asamKuat" },
  { name: "HI", type: "asamKuat" },
  { name: "HClO4", type: "asamKuat" },
  { name: "HClO3", type: "asamKuat" },

  // ================= ASAM LEMAH =================
  { name: "Cuka", type: "asamLemah" },
  { name: "Jeruk", type: "asamLemah" },
  { name: "Teh", type: "asamLemah" },
  { name: "Susu Asam", type: "asamLemah" },
  { name: "H2CO3", type: "asamLemah" },
  { name: "H3PO4", type: "asamLemah" },
  { name: "Asam Format", type: "asamLemah" },
  { name: "Asam Laktat", type: "asamLemah" },
  { name: "Asam Asetat", type: "asamLemah" },

  // ================= BASA KUAT =================
  { name: "NaOH", type: "basaKuat" },
  { name: "KOH", type: "basaKuat" },
  { name: "Ca(OH)2", type: "basaKuat" },
  { name: "Ba(OH)2", type: "basaKuat" },
  { name: "Sr(OH)2", type: "basaKuat" },
  { name: "LiOH", type: "basaKuat" },

  // ================= BASA LEMAH =================
  { name: "Sabun", type: "basaLemah" },
  { name: "Detergen", type: "basaLemah" },
  { name: "Amonia", type: "basaLemah" },
  { name: "Mg(OH)2", type: "basaLemah" },
  { name: "NH4OH", type: "basaLemah" },
  { name: "Baking Soda", type: "basaLemah" },

  // ================= NETRAL =================
  { name: "Air", type: "netral" },
  { name: "Gula", type: "netral" },
  { name: "Garam Meja", type: "netral" },
  { name: "Minyak", type: "netral" },
  { name: "Alkohol", type: "netral" },
  { name: "Urea", type: "netral" },
  { name: "Natrium Klorida", type: "netral" }
]; // Bagian Melisa

let currentQuestion;
let score = 0;
let health = 3;
let gameState = "start";

// Bagian Renita
function setup() {
  createCanvas(600, 400);
  player = new Player();
  nextQuestion();
}

function draw() {
  background(30, 40, 70);

  if (gameState === "start") {
    drawStartScreen();
  } else if (gameState === "play") {
    gamePlay();
  } else if (gameState === "over") {
    drawGameOverScreen();
  } else if (gameState === "win") {
    drawWinScreen();
  }
}

function drawStartScreen() {
  textAlign(CENTER);
  fill(255);
  textSize(32);
  text("ACID–BASE CATCHER", width / 2, height / 2 - 20);
  textSize(18);
  text("Klik mouse untuk memulai", width / 2, height / 2 + 20);
}

function drawGameOverScreen() {
  textAlign(CENTER);
  fill(255);
  textSize(28);
  text("Game Over!", width / 2, height / 2 - 20);
  textSize(20);
  text("Score: " + score, width / 2, height / 2 + 10);
  text("Klik untuk bermain lagi", width / 2, height / 2 + 40);
}

function drawWinScreen() {
  textAlign(CENTER);
  fill(255);
  textSize(32);
  text("🎉 YOU WIN! 🎉", width / 2, height / 2 - 20);
  textSize(20);
  text("Score: " + score + " / " + maxPoint, width / 2, height / 2 + 10);
  text("Klik untuk bermain lagi", width / 2, height / 2 + 40);
}

function mousePressed() {
  if (gameState === "start" || gameState === "over" || gameState === "win") {
    resetGame();
    gameState = "play";
  }
} // Bagian Renita

function resetGame() {
  score = 0;
  health = 3;
  items = [];
  particles = [];
  nextQuestion();
}

function gamePlay() {
  fill(255);
  textSize(18);
  textAlign(CENTER);
  text(currentQuestion.q, width / 2, 30);

  player.update();
  player.show();

  if (frameCount % 60 === 0) items.push(new Substance());

  for (let p of particles) {
    p.update();
    p.show();
  }
  particles = particles.filter(p => p.life > 0);

  for (let it of items) {
    it.update();
    it.show();

    if (it.hits(player)) {

      if (it.type === "heart") {
        health++;
        it.y = height + 200;
        continue;
      }

      if (matchesAnswer(it.type, currentQuestion.answer)) {
        score++;

        for (let i = 0; i < 15; i++) {
          particles.push(new Particle(it.x, it.y, it.color));
        }

        nextQuestion();

        if (score >= maxPoint) {
          gameState = "win";
        }

      } else {
        health--;
      }

      it.y = height + 200;
    }
  }

  items = items.filter(i => i.y < height + 30);

  textAlign(LEFT);
  textSize(18);
  text("Score: " + score + " / " + maxPoint, 10, 20);
  text("Health: " + health, 10, 40);

  if (health <= 0) gameState = "over";
}

// Bagian Melisa
function nextQuestion() {
  currentQuestion = random(questions);
}

// Bagian Melisa
function matchesAnswer(type, answer) {
  if (answer === "asam" && (type === "asamLemah" || type === "asamKuat")) return true;
  if (answer === "basa" && (type === "basaLemah" || type === "basaKuat")) return true;
  return type === answer;
}

// ===================== PLAYER ===================== (Bagian apis)
class Player {
  constructor() {
    this.x = width / 2;
    this.y = height - 50;
  }

  update() {
    this.x = mouseX;
    this.x = constrain(this.x, 20, width - 20);
  }

  show() {
    fill(0, 255, 100);
    ellipse(this.x, this.y, 40, 40);
  }
}

// ===================== SUBSTANCE ===================== // Bagian Kia
class Substance {
  constructor() {
  
    if (random(1) < 0.1) {
      this.name = "❤";
      this.type = "heart";
      this.color = color(255, 0, 100);
    } else {
      let s = random(substances);
      this.name = s.name;
      this.type = s.type;

      if (this.type === "asamKuat") this.color = color(255, 80, 80);
      else if (this.type === "asamLemah") this.color = color(255, 150, 150);
      else if (this.type === "basaKuat") this.color = color(80, 80, 255);
      else if (this.type === "basaLemah") this.color = color(150, 150, 255);
      else if (this.type === "netral") this.color = color(180, 255, 180);
    }

    this.x = random(20, width - 20);
    this.y = -10;

    this.speed = random(2, 4);
  }

  update() {
    this.y += this.speed;
  }

  show() {
    fill(this.color);
    textAlign(CENTER);
    textSize(20);
    text(this.name, this.x, this.y);
  }

  hits(player) {
    return dist(this.x, this.y, player.x, player.y) < 30;
  }
} // Bagian Apis

// ===================== PARTICLE EFFECT ===================== (Bagian jason)
class Particle {
  constructor(x, y, col) {
    this.x = x;
    this.y = y;
    this.vx = random(-2, 2);
    this.vy = random(-3, -1);
    this.life = 30;
    this.color = col;
  }

  update() {
    this.x += this.vx;
    this.y += this.vy;
    this.vy += 0.1;
    this.life--;
  }

  show() {
    fill(red(this.color), green(this.color), blue(this.color), this.life * 8);
    noStroke();
    ellipse(this.x, this.y, 5, 5);
  }
}