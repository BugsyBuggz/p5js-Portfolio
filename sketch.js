let img1;
let img2;
let canvas;

async function setup() {
  canvas = createCanvas(1000,500);
  canvas.parent("sketch-holder")
  img1 = await loadImage("Assets/TheDreams.jpg");
  //img2 = await loadImage("Assets/LB Logo.png")
}

function draw() {
  background(255);
  image(img1,0,0,1000,500);
  //image(img2,400,0,200,200);
}