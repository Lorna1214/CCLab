let particles = [];
let burst = 0;
let vines = [];
let bgVines = [];
let ellipseCx = 0;
let ellipseCy = 70;
let ellipseRx = 90;
let ellipseRy = 125;
let heartPhase = 0;
let currentSpeed = 0.16;
let scene = 1;
let toNext = false;
let dead = false;
let reviving = false; //variables

const SONG_FONT = '"Songti SC", "SimSun", "STSong", "宋体", serif';

function setup() {
  createCanvas(800, 500);
  textAlign(CENTER, CENTER);
  textFont(SONG_FONT);
}

function mousePressed() {
  if (scene >= 2) {
    let d = dist(mouseX, mouseY, width / 2, height / 2);

    //dead status
    if (dead == true) {
      if (reviving == false) {
        if (d < 170) {
          reviving = true;
          for (let i = 0; i < 24; i++) {
            particles.push(new Particle(mouseX, mouseY));
          }
        }
      }
    }

    //normal status
    if (d < 220) {
      burst = 1;
      for (let i = 0; i < 70; i++) {
        particles.push(new Particle(width / 2, height / 2));
      }
    }
  }
}

//background vine
function burstBgVines() {
  burst = 1;
  for (let i = 0; i < 120; i++) {
    particles.push(new Particle(width / 2, height / 2));
  }

  let count = 12;
  for (let i = 0; i < count; i++) {
    let a = (TWO_PI / count) * i;
    bgVines.push(new Vine(width / 2, height / 2, "red", 1.2, "canvas", a));
  }
}

function keyPressed() {
  if (scene == 1) {
    if (key == " ") {
      scene = 2;
      toNext = false;
    }
  } else if (scene == 2 || scene == 3) {
    if (toNext == false) {
      if (key == "y" || key == "Y") {
        addVine("red");
        toNext = true;
      } else if (key == "n" || key == "N") {
        addVine("black");
        toNext = true;
      }
    }
  } else if (scene == 4) {
    if (toNext == false) {
      if (key == "y" || key == "Y") {
        addVine("red");
      } else if (key == "n" || key == "N") {
        addVine("black");
      }
      toNext = true;
    }
  } else if (scene == 5) {
    if (key == "y" || key == "Y") {
      burstBgVines();
    }
    if (key == "n" || key == "N") {
      dead = true;
    }
  }
}

//heart vine
function addVine(type) {
  for (let i = 0; i < vines.length; i++) {
    vines[i].transp = 30;
  }

  let spd = 1.2;

  vines.push(
    new Vine(ellipseCx, ellipseCy - ellipseRy, type, spd, "ellipse", PI / 2)
  );
}

function heartColor() {
  if (dead == true) {
    return color(35, 32, 38);
  } else {
    return color(230, 155, 160);
  }
}

function draw() {
  background(0);

  for (let i = 0; i < bgVines.length; i++) {
    bgVines[i].update();
    bgVines[i].display();
  }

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
  }

  if (scene != 1) {
    if (toNext == true) {
      if (scene == 2) {
        scene = 3;
      } else if (scene == 3) {
        scene = 4;
      } else if (scene == 4) {
        scene = 5;
      }
      toNext = false;
    }

    if (scene >= 4) {
      if (dead == true && reviving == true) {
        dead = false;
        reviving = false;
      }
    }

    burst = burst - 0.015;
    if (burst < 0) {
      burst = 0;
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

    pop();

    particles.push(new Particle(width / 2, height / 2));

    let base = 0.16;
    let currentSpeed;
    if (dead == true) {
      currentSpeed = 0;
    } else {
      currentSpeed = base;
    }

    push();
    translate(width / 2, height / 2);

    heartPhase = heartPhase + currentSpeed;

    let minScale = 0.92 - burst * 0.07;
    let maxScale = 1.08 + burst * 0.09;
    scale(map(sin(heartPhase), -1, 1, minScale, maxScale));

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

    for (let i = 0; i < particles.length; i++) {
      particles[i].update();
      particles[i].show();

      if (particles[i].isDead()) {
        particles.splice(i, 1);
        i--;
      }
    }

    push();
    translate(mouseX, mouseY);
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
    if (this.isBurst == true) {
      fill(255, 160, 60, this.life);
    } else {
      fill(255, 175, 185, this.life);
    }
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
  constructor(x, y, type, speed, mode, angle) {
    this.type = type;
    this.speed = speed;
    this.maxBranches = 10;
    this.transp = 255;
    this.mode = mode;
    this.ox = x;
    this.oy = y;
    this.rootAngle = angle;

    this.branches = [];
    let startBranch = {
      points: [{ x: x, y: y }],
      angle: angle,
      depth: 0,
      growing: true,
    };
    this.branches.push(startBranch);
  }

  canGrow(x, y) {
    if (this.mode == "ellipse") {
      let dx = x - ellipseCx;
      let dy = y - ellipseCy;
      let inside =
        (dx * dx) / (ellipseRx * ellipseRx) +
        (dy * dy) / (ellipseRy * ellipseRy);
      return inside <= 1;
    }
    return true;
  }

  update() {
    for (let i = 0; i < this.branches.length; i++) {
      let b = this.branches[i];
      if (b.growing == true) {
        let last = b.points[b.points.length - 1];
        let nx = last.x + cos(b.angle) * this.speed;
        let ny = last.y + sin(b.angle) * this.speed;

        if (this.canGrow(nx, ny) == true) {
          b.points.push({ x: nx, y: ny });

          let isBlack = false;
          if (this.type == "black") {
            isBlack = true;
          }

          let branchChance = 0.02;
          let turnRange = PI / 4;
          let jitter = 0.05;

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
                  growing: true,
                });
                this.branches.push({
                  points: [{ x: nx, y: ny }],
                  angle: a2,
                  depth: b.depth + 1,
                  growing: true,
                });

                b.angle = b.angle + random(-turnRange / 2, turnRange / 2);
              }
            }
          } else {
            b.angle = b.angle + random(-jitter, jitter);
          }
        } else {
          b.growing = false;
        }
      }
    }
  }

  display() {
    noFill();
    let isBlack = false;
    if (this.type == "black") {
      isBlack = true;
    }

    if (isBlack == true) {
      stroke(0, this.transp);
    } else {
      stroke(180, 20, 20, this.transp);
    }

    for (let i = 0; i < this.branches.length; i++) {
      let b = this.branches[i];
      let base = 2.4;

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
        strokeWeight(lerp(w0, w1, t));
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
