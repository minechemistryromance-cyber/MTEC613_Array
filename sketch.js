let x, y, d;
let numCircles = 30;
let spacing;
let colorPalette = [
  '#0D3B66', '#FAF0CA', '#F4D35E', '#EE964B', '#F95738',
  '#89B0AE', '#FFD6BA', '#33658A', '#F6AE2D', '#86BBD8'
];

function setup() {
  createCanvas(600, 600);
  x = width / 2;
  y = height / 2;

  d = width * 0.9; // slightly smaller than canvas
  spacing = d / numCircles;
  noFill();
}

function draw() {
  background('#0A0A1F'); 


  let circleDiameter = d;

  push();
  translate(width / 2, height / 2);
  rotate(sin(frameCount * 0.01) * 0.3);
  translate(-width / 2, -height / 2);

  for (let i = 0; i < numCircles; i++) {
    // Fade colors for depth
    let c = color(colorPalette[i % colorPalette.length]);
    c.setAlpha(map(i, 0, numCircles, 255, 40));
    stroke(c);

    // Pulsing stroke weight for shimmering illusion
    strokeWeight(map(sin(i * 0.3 + frameCount * 0.03), -1, 1, 0.5, 8));

    // Sinusoidal offset for motion illusion
    let offSet = sin(frameCount * 0.02 + i * 0.3) * 80;

    ellipse(x + offSet, y, circleDiameter);
    circleDiameter -= spacing + sin(frameCount * 0.01) * 2; // breathing depth
  }

  pop();

  mySign();
}

function mySign() {
  push();
  noStroke();
  fill('white');
  textSize(18);
  textFont('monospace');
  textAlign(RIGHT, BOTTOM);
  text('Sandra Chang', width - 10, height - 10);
  pop();
}

