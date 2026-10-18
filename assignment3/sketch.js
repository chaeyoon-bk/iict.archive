let taste = [0, 0, 0, 0, 0, 0, 0, 0];
let showMessage = false;

let x = [140, 260, 380, 500,
         140, 260, 380, 500];

let y = [160, 160, 160, 160,
         300, 300, 300, 300];

function setup() {
  createCanvas(640, 480);
}


function draw() {
  background(245, 230, 200);

  fill(80, 60, 45);
  noStroke();
  rect(70, 80, 500, 310, 25);

  for (let i = 0; i < 8; i++) {
    let size = 90;
    drawTakoyaki(x[i], y[i], size, taste[i]);
  }

  if (showMessage) {
    fill(60);
    textAlign(CENTER);
    textSize(18);
    text("다 먹어버렸다...", width / 2, 440);
  } 

}


function drawTakoyaki(px, py, size, type) {

  fill(205, 120, 50);
  noStroke();
  circle(px, py, size);

  fill(230, 145, 65);
  circle(px - 8, py - 10, size * 0.7);


  if (type == 0) {

    stroke(90, 45, 25);
    strokeWeight(5);
    noFill();
    arc(px - 20, py - 10, 35, 25, 0, PI);
    arc(px + 5, py + 5, 40, 25, 0, PI);
    arc(px + 20, py - 15, 30, 20, 0, PI);

    stroke(255);
    strokeWeight(4);
    line(px - 30, py - 5, px - 10, py - 15);
    line(px - 5, py - 15, px + 15, py - 5);
    line(px + 15, py - 5, px + 30, py - 15);

    noStroke();
    fill(70, 130, 60);
    circle(px - 20, py - 25, 7);
    circle(px + 5, py - 30, 6);
    circle(px + 25, py - 20, 7);
  }


  else if (type == 1) {

    stroke(190, 35, 25);
    strokeWeight(9);
    noFill();
    line(px - 30, py - 15, px - 10, py);
    line(px - 5, py, px + 15, py - 15);
    line(px + 15, py - 15, px + 30, py);

    stroke(255);
    strokeWeight(4);
    line(px - 25, py + 5, px - 5, py - 5);
    line(px, py - 5, px + 20, py + 5);

    noStroke();
    fill(160, 30, 20);
    circle(px - 20, py - 25, 5);
    circle(px + 5, py - 28, 5);
    circle(px + 25, py - 20, 5);

    fill(60, 120, 50);
    circle(px - 5, py - 30, 6);
    circle(px + 20, py - 28, 6);
  }


  else if (type == 2) {

    fill(255, 205, 60);
    noStroke();
    ellipse(px, py - 5, size * 0.75, size * 0.55);
    ellipse(px - 25, py + 20, 18, 35);
    ellipse(px + 5, py + 25, 20, 40);
    ellipse(px + 28, py + 15, 15, 30);

    stroke(255);
    strokeWeight(3);
    line(px - 25, py - 15, px - 5, py - 25);
    line(px, py - 25, px + 20, py - 15);

    
    noStroke();
    fill(60, 130, 55);

    circle(px - 20, py - 30, 6);
    circle(px + 5, py - 32, 6);
    circle(px + 25, py - 25, 6);
  }
}


function mousePressed() {

  for (let i = 0; i < 8; i++) {

    if (dist(mouseX, mouseY, x[i], y[i]) < 45) {

      taste[i]++;

      if (taste[i] > 2) {
        taste[i] = 0;
      }
    }
  }
}



function keyPressed() {

  showMessage = true;

  setTimeout(function() {

    for (let i = 0; i < 8; i++) {
      taste[i] = 0;
    }

    showMessage = false;

  }, 1000);
}