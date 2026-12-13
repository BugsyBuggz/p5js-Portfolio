let img1;
let img2;
let showFirst = true;

async function setup() {
  createCanvas(1000,500);

  // wait until both images are loaded
  img1 = await loadImage("Assets/TheDreams.jpg");
  img2 = await loadImage("Assets/IntrusiveThoughts.jpg")
  img3 = await loadImage("Assets/ShrimpCocktail.jpg")
}

// runs every time the mouse is clicked
function mouseClicked() {
  showFirst = !showFirst; // flip between true and false
}

function draw() {
  background(0);

  if (showFirst) {
    image(img1, 0, 0, 1000, 500);
  } else {
    image(img2, 100, 0, 800, 600);
  }
}