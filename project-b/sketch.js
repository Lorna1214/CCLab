let particles = [];
let burst = 0;

let vines = [];
let bgVines = [];

let ellipseCx = 0;
let ellipseCy = 70;
let ellipseRx = 90;
let ellipseRy = 125;

let redCount = 0;
let whiteCount = 0;

let heartPhase = 0;
let currentSpeed = 0.16;

let BLACK_START = 8;
let BLACK_STOP = 20;

let scene = 1;
let sceneTimer = 0;
let toNext = false;
let fadeIn = 0;
let TRANSITION_DELAY = 80;

let nCount = 0;
let deathLevel = 0;
let dead = false;
let reviving = false;

const SONG_FONT = '"Songti SC", "SimSun", "STSong", "宋体", serif';

function setup() {
  createCanvas(800, 500);
  cursor("none");
  textAlign(CENTER, CENTER);
  textFont(SONG_FONT);
}

function mousePressed() {
  if (scene < 2) {
    return;
  }

  let d = dist(mouseX, mouseY, width / 2, height / 2);

  if (dead == true) {
    if (reviving == false) {
      if (d < 170) {
        reviving = true;
        for (let i = 0; i < 24; i++) {
          particles.push(new Particle(mouseX, mouseY));
        }
        return;
      }
    }
  }

  if (d < 220) {
    burst = 1;
    for (let i = 0; i < 70; i++) {
      particles.push(new Particle(width / 2, height / 2));
    }
  }
}

function burstBgVines() {
  burst = 1;
  for (let i = 0; i < 120; i++) {
    particles.push(new Particle(width / 2, height / 2));
  }

  let count = 12;
  let baseA = random(TWO_PI);

  for (let i = 0; i < count; i++) {
    let a = baseA + (TWO_PI / count) * i;
    let offset = random(-0.12, 0.12);
    a = a + offset;
    bgVines.push(new Vine(width / 2, height / 2, "red", 1.2, "canvas", a, 700));
  }
}

function keyPressed() {
  if (scene == 1) {
    if (key == " ") {
      scene = 2;
      sceneTimer = 0;
      toNext = false;
      fadeIn = 255;
      return false;
    }
    return;
  }

  if (scene == 2 || scene == 3) {
    if (toNext == true) {
      return;
    }
    if (key == "y" || key == "Y") {
      addVine("red");
      redCount = redCount + 1;
      if (whiteCount >= BLACK_STOP) {
        whiteCount = whiteCount - 2;
        if (whiteCount < 0) {
          whiteCount = 0;
        }
      }
      toNext = true;
      sceneTimer = 0;
    }
    else if (key == "n" || key == "N") {
      addVine("black");
      whiteCount = whiteCount + 1;
      toNext = true;
      sceneTimer = 0;
    }
    return;
  }

  if (scene == 4) {
    if (toNext == true) {
      return;
    }
    if (key == "y" || key == "Y") {
      addVine("red");
      redCount = redCount + 1;
      if (whiteCount >= BLACK_STOP) {
        whiteCount = whiteCount - 2;
        if (whiteCount < 0) {
          whiteCount = 0;
        }
      }
    }
    else if (key == "n" || key == "N") {
      addVine("black");
      whiteCount = whiteCount + 1;
    }
    toNext = true;
    sceneTimer = 0;
    return;
  }

  if (scene == 5) {
    if (key == "r" || key == "R") {
      resetAll();
      return;
    }
    if (key == "y" || key == "Y") {
      burstBgVines();
    }
    if (key == "n" || key == "N") {
      nCount = nCount + 1;
      dead = true;
    }
  }
}

function addVine(type) {
  for (let i = 0; i < vines.length; i++) {
    vines[i].alpha = 30;
  }

  let spd = 1.2;
  if (scene == 3) {
    spd = 0.45;
  }

  vines.push(
    new Vine(
      ellipseCx,
      ellipseCy - ellipseRy,
      type,
      spd,
      "ellipse",
      PI / 2,
      700
    )
  );
}

function resetAll() {
  particles = [];
  vines = [];
  bgVines = [];
  redCount = 0;
  whiteCount = 0;
  heartPhase = 0;
  currentSpeed = 0.16;
  burst = 0;
  scene = 1;
  sceneTimer = 0;
  toNext = false;
  fadeIn = 0;
  nCount = 0;
  deathLevel = 0;
  dead = false;
  reviving = false;
}

function heartColor() {
  let darkAmt = 0;
  if (whiteCount > BLACK_START) {
    darkAmt = (whiteCount - BLACK_START) * 11;
  }
  if (darkAmt > 220) {
    darkAmt = 220;
  }

  let r = 230 + redCount * 8 - darkAmt;
  let g = 155 - redCount * 4 - darkAmt;
  let b = 160 - redCount * 4 - darkAmt;

  if (r < 0) {
    r = 0;
  }
  if (g < 0) {
    g = 0;
  }
  if (b < 0) {
    b = 0;
  }

  if (deathLevel > 0) {
    let factor = 1 - deathLevel;
    r = r * factor + 18 * deathLevel;
    g = g * factor + 16 * deathLevel;
    b = b * factor + 26 * deathLevel;
  }

  return color(r, g, b);
}

function draw() {
  background(0);

  if (scene == 1) {
    push();
    fill(255, 220, 230);
    textSize(15);
    text(
      "In a thousand years of time...Technology is so advanced.",
      width / 2,
      180
    );
    text(
      "Our own TRUE SELF is lost.Here is a chance to remember your true self.",
      width / 2,
      200
    );
    text("Are you ready to start?", width / 2, 220);

    fill(100, 110, 140);
    rect(width / 2 - 80, 300, 160, 70, 12);
    fill(255);
    textSize(24);
    text("SPACE", width / 2, 335);

    fill(255, 220, 230);
    textSize(13);
    text("(press the space bar to begin)", width / 2, 395);
    pop();
    return;
  }

  sceneTimer = sceneTimer + 1;

  if (toNext == true) {
    if (sceneTimer > TRANSITION_DELAY) {
      if (scene == 2) {
        scene = 3;
      }
      else if (scene == 3) {
        scene = 4;
      }
      else if (scene == 4) {
        scene = 5;
      }
      toNext = false;
      sceneTimer = 0;
      fadeIn = 255;
    }
  }

  if (scene >= 4) {
    if (dead == true) {
      if (reviving == true) {
        deathLevel = deathLevel - 0.008;
        if (deathLevel <= 0) {
          dead = false;
          reviving = false;
          nCount = 0;
          whiteCount = whiteCount - 4;
          if (whiteCount < 0) {
            whiteCount = 0;
          }
          redCount = redCount + 1;
        }
      }
      else {
        deathLevel = deathLevel + 0.012;
        if (deathLevel > 1) {
          deathLevel = 1;
        }
      }
    }
  }

  burst = burst - 0.015;
  if (burst < 0) {
    burst = 0;
  }

  for (let i = 0; i < bgVines.length; i++) {
    bgVines[i].update();
    bgVines[i].display();
  }

  push();
  noStroke();
  fill(220, 120, 130, 90);
  textSize(38);

  let title = "  Remember me？";
  if (scene == 3) {
    title = "Do you feel everything by yourself?";
  }
  if (scene == 4) {
    title = "Do you still remember how to feel?";
  }
  if (scene == 5) {
    title = "Do you still remember your true self?";
  }

  text(title, width / 2, 30);

  textSize(12);
  fill(220, 120, 130, 150);
  text("（Y means yes, N means no）", width / 2, 60);

  if (dead == true) {
    let blink = sin(frameCount * 0.08);
    let alphaVal = 70 + blink * 40;
    fill(255, 255, 255, alphaVal);
    textSize(13);
    text("（click the heart to bring it back）", width / 2, 82);
  }
  pop();

  if (random() < 0.7) {
    particles.push(new Particle(width / 2, height / 2));
  }
  if (random() < 0.5) {
    particles.push(new Particle(width / 2, height / 2));
  }

  let accel = 0;
  if (whiteCount > BLACK_START) {
    accel = (whiteCount - BLACK_START) / (BLACK_STOP - BLACK_START);
  }
  if (accel > 1) {
    accel = 1;
  }

  let base;
  if (whiteCount >= BLACK_STOP) {
    base = 0;
  }
  else {
    base = 0.16 + accel * 0.3;
  }

  currentSpeed = base * (1 - deathLevel);

  push();
  translate(width / 2, height / 2);

  heartPhase = heartPhase + currentSpeed;
  let beat = sin(heartPhase);

  let minScale = 0.92 - burst * 0.07;
  let maxScale = 1.08 + burst * 0.09;
  let scaleFactor = map(beat, -1, 1, minScale, maxScale);
  scale(scaleFactor);

  let heartC = heartColor();
  push();
  translate(80, 20);
  noStroke();
  fill(heartC);

  let size = 100;
  ellipse(0, -50, size, size * 0.9);
  circle(-50, -100, size * 1.2);
  ellipse(-80, 50, size * 1.8, size * 2.5);
  triangle(-110, -100, -150, -30, -90, -30);
  ellipse(-100, 150, size * 0.8, size * 1.1);
  triangle(-140, 160, -150, 130, -112, 96);
  triangle(-25, 120, -15, 140, -82, 200);
  triangle(45, -30, 10, 40, -30, 10);

  ellipse(-50, -190, size * 0.2, size * 0.1);
  ellipse(-80, -180, size * 0.2, size * 0.1);
  ellipse(-20, -180, size * 0.2, size * 0.1);
  ellipse(-150, -100, size * 0.5, size * 0.2);
  pop();

  push();
  translate(80, 20);
  stroke(220, 220, 220);

  let dark = color(red(heartC) - 20, green(heartC) - 20, blue(heartC) - 20);
  let light = color(red(heartC) + 15, green(heartC) + 15, blue(heartC) + 15);

  fill(dark);
  circle(-50, -100, size * 1.2);
  fill(light);
  ellipse(-80, 50, size * 1.8, size * 2.5);
  noFill();
  ellipse(0, -50, size, size * 0.9);
  ellipse(-100, 150, size * 0.8, size * 1.1);
  ellipse(-150, -100, size * 0.5, size * 0.2);
  line(-175, -100, -160, -10);
  line(-125, -100, -130, -65);
  ellipse(-50, -190, size * 0.2, size * 0.1);
  ellipse(-80, -180, size * 0.2, size * 0.1);
  ellipse(-20, -180, size * 0.2, size * 0.1);
  line(-30, -180, -30, -157);
  line(-10, -180, -15, -149);
  line(-60, -190, -60, -160);
  line(-40, -190, -40, -160);
  line(-90, -180, -85, -149);
  line(-70, -180, -70, -158);
  pop();

  for (let i = 0; i < vines.length; i++) {
    vines[i].update();
    vines[i].display();
  }
  pop();

  let newParticles = [];
  for (let i = 0; i < particles.length; i++) {
    particles[i].update();
    particles[i].show();
    if (particles[i].isDead() == false) {
      newParticles.push(particles[i]);
    }
  }
  particles = newParticles;

  push();
  translate(mouseX, mouseY);
  let s = 1 + burst * 0.35;
  scale(s);
  fill(255);
  noStroke();
  ellipse(0, 6, 16, 22);
  ellipse(-7, -14, 6, 14);
  ellipse(-2, -16, 6, 14);
  ellipse(3, -14, 6, 14);
  ellipse(8, -9, 6, 12);
  ellipse(-11, 4, 6, 10);
  pop();
}

class Particle {
  constructor(ox, oy) {
    this.x = ox + random(-180, 180);
    this.y = oy + random(-160, 160);
    this.vx = random(-1.6, 1.6);
    this.vy = random(-1.6, 1.6);
    this.life = 255;
    this.r = random(2, 5);
    this.isBurst = false;

    if (burst > 0.1) {
      this.isBurst = true;
    }
  }

  update() {
    this.x = this.x + this.vx;
    this.y = this.y + this.vy;
    this.life = this.life - 4;
  }

  show() {
    noStroke();
    let pink = color(255, 175, 185);
    let orange = color(255, 160, 60);
    let c;

    if (this.isBurst == true) {
      c = orange;
    }
    else {
      c = pink;
    }

    fill(red(c), green(c), blue(c), this.life);
    circle(this.x, this.y, this.r);
  }

  isDead() {
    if (this.life <= 0) {
      return true;
    }
    return false;
  }
}

class Vine {
  constructor(x, y, type, speed, mode, angle, maxLen) {
    this.type = type;
    this.speed = speed;
    this.maxBranches = 10;
    this.alpha = 255;
    this.mode = mode;
    this.maxLen = maxLen;
    this.ox = x;
    this.oy = y;
    this.rootAngle = angle;

    this.branches = [];
    let startBranch = {
      points: [{ x: x, y: y }],
      angle: angle,
      depth: 0,
      growing: true
    };
    this.branches.push(startBranch);
  }

  canGrow(x, y) {
    if (this.mode == "ellipse") {
      let dx = (x - ellipseCx) / ellipseRx;
      let dy = (y - ellipseCy) / ellipseRy;
      let result = dx * dx + dy * dy;
      if (result <= 1) {
        return true;
      }
      else {
        return false;
      }
    }

    if (x < -20) {
      return false;
    }
    if (x > width + 20) {
      return false;
    }
    if (y < -20) {
      return false;
    }
    if (y > height + 20) {
      return false;
    }

    let d = dist(this.ox, this.oy, x, y);
    if (d <= this.maxLen) {
      return true;
    }
    return false;
  }

  update() {
    for (let i = 0; i < this.branches.length; i++) {
      let b = this.branches[i];

      if (b.growing == false) {
        continue;
      }

      let last = b.points[b.points.length - 1];
      let nx = last.x + cos(b.angle) * this.speed;
      let ny = last.y + sin(b.angle) * this.speed;

      if (this.canGrow(nx, ny) == false) {
        b.growing = false;
        continue;
      }

      b.points.push({ x: nx, y: ny });

      let isBlack = false;
      if (this.type == "black") {
        isBlack = true;
      }

      let branchChance;
      let turnRange;
      let jitter;

      if (isBlack == true) {
        branchChance = 0.03;
        turnRange = PI / 3;
        jitter = 0.08;
      }
      else {
        branchChance = 0.01;
        turnRange = PI / 6;
        jitter = 0.03;
      }

      let randomNum = random();
      if (randomNum < branchChance) {
        if (b.depth < 3) {
          if (this.branches.length < this.maxBranches) {
            let a1 = b.angle + random(-turnRange, turnRange);
            let a2 = b.angle + random(-turnRange, turnRange);

            this.branches.push({
              points: [{ x: nx, y: ny }],
              angle: a1,
              depth: b.depth + 1,
              growing: true
            });
            this.branches.push({
              points: [{ x: nx, y: ny }],
              angle: a2,
              depth: b.depth + 1,
              growing: true
            });

            b.angle = b.angle + random(-turnRange / 2, turnRange / 2);
          }
        }
      }
      else {
        b.angle = b.angle + random(-jitter, jitter);
      }

      if (this.mode == "ellipse") {
        if (b.angle < PI / 2 - 1.2) {
          b.angle = PI / 2 - 1.2;
        }
        if (b.angle > PI / 2 + 1.2) {
          b.angle = PI / 2 + 1.2;
        }
      }
      else {
        if (b.angle < this.rootAngle - 1.4) {
          b.angle = this.rootAngle - 1.4;
        }
        if (b.angle > this.rootAngle + 1.4) {
          b.angle = this.rootAngle + 1.4;
        }
      }
    }
  }

  display() {
    noFill();
    strokeCap(ROUND);

    let isBlack = false;
    if (this.type == "black") {
      isBlack = true;
    }

    if (isBlack == true) {
      stroke(0, this.alpha);
    }
    else {
      stroke(180, 20, 20, this.alpha);
    }

    for (let i = 0; i < this.branches.length; i++) {
      let b = this.branches[i];
      let base;

      if (isBlack == true) {
        base = 2.6;
      }
      else {
        base = 2.2;
      }

      let w0 = base / (1 + b.depth * 0.8);
      if (w0 < 0.4) {
        w0 = 0.4;
      }

      let w1 = w0 * 0.45;
      if (w1 < 0.25) {
        w1 = 0.25;
      }

      for (let j = 1; j < b.points.length; j++) {
        let t = j / (b.points.length - 1);
        let sw = lerp(w0, w1, t);
        strokeWeight(sw);
        line(
          b.points[j - 1].x,
          b.points[j - 1].y,
          b.points[j].x,
          b.points[j].y
        );
      }
    }
  }
}
