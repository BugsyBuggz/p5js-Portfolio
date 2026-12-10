let img1;
let img2;
let canvas;

async function setup() {
  canvas = createCanvas(799,533);
  canvas.parent("sketch-holder")
  img1 = await loadImage("Assets/IntrusiveThoughts.jpg");
  //img2 = await loadImage("Assets/LB Logo.png")
}

function draw() {
  background(255);
  image(img1,0,0,799,533);
  //image(img2,400,0,200,200);
}