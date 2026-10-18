


function setup() {
  createCanvas(600, 600);

  redX1 = random([100, 300, 500]);
  redY1 = random([100, 300, 500]);
  redX2 = random([100, 300, 500]);
  redY2 = random([100, 300, 500]);
  redX3 = random([100, 300, 500]);
  redY3 = random([100, 300, 500]);

  yellowX1 = random([100, 300, 500]);
  yellowY1 = random([100, 300, 500]);
  yellowX2 = random([100, 300, 500]);
  yellowY2 = random([100, 300, 500]);

  blueX1 = random([100, 300, 500]);
  blueY1 = random([100, 300, 500]);
  blueX2 = random([100, 300, 500]);
  blueY2 = random([100, 300, 500]);

  greenX = random([100, 300, 500]);
  greenY = random([100, 300, 500]);
}


function draw() {

  background(240);

  fill(255,241,209);
  stroke(255);
  rect(0, 0, 200, 200);
  rect(200, 0, 200, 200);
  rect(400, 0, 200, 200);

  rect(0, 200, 200, 200);
  rect(200, 200, 200, 200);
  rect(400, 200, 200, 200);

  rect(0, 400, 200, 200);
  rect(200, 400, 200, 200);
  rect(400, 400, 200, 200);


  fill(223, 48, 28);
  noStroke();
  ellipse(redX1, redY1, 80, 80);
  ellipse(redX2, redY2, 80, 80);
  ellipse(redX3, redY3, 80, 80);


  fill(255, 145, 0);

  ellipse(yellowX1, yellowY1, 80, 80);
  ellipse(yellowX2, yellowY2, 80, 80);


  fill(0, 183, 205);
  ellipse(blueX1, blueY1, 80, 80);
  ellipse(blueX2, blueY2, 80, 80);


  fill(0, 180, 80);
  ellipse(greenX, greenY, 80, 80);
}


function mousePressed() {

  redX1 = random([100, 300, 500]);
  redY1 = random([100, 300, 500]);
  redX2 = random([100, 300, 500]);
  redY2 = random([100, 300, 500]);
  redX3 = random([100, 300, 500]);
  redY3 = random([100, 300, 500]);

  yellowX1 = random([100, 300, 500]);
  yellowY1 = random([100, 300, 500]);
  yellowX2 = random([100, 300, 500]);
  yellowY2 = random([100, 300, 500]);

  blueX1 = random([100, 300, 500]);
  blueY1 = random([100, 300, 500]);
  blueX2 = random([100, 300, 500]);
  blueY2 = random([100, 300, 500]);

  greenX = random([100, 300, 500]);
  greenY = random([100, 300, 500]);
}
