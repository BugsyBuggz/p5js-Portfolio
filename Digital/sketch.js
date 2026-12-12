let c1; 
let c2; 
let c3;

let canvas;

function setup() {
  canvas = createCanvas(400, 400);
  canvas.parent("sketch-holder");
  
  // Pink
  c1 = color(255, 0, 190);

  // Orange
  c2 = color(255,150,0);

  // Yellow
  c3 = color(255,210,0);
}

function draw() {
  // Fills the background with the color yellow
  background(140, 237, 237);
}