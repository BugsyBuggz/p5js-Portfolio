let img1;
let img2;
let numberOfImages = 3;
let imageToShow = 0;

async function setup() {
  createCanvas(1000,500);

  // wait until both images are loaded
  img1 = await loadImage("Assets/TheDreams.jpg");
  img2 = await loadImage("Assets/IntrusiveThoughts.jpg")
  img3 = await loadImage("Assets/ShrimpCocktail.jpg")
  img4 = await loadImage("Assets/RWSRecord.jpg")
}

// Runs every time the mouse is clicked
function mouseClicked() {
  if (imageToShow + 1 > numberOfImages){
    imageToShow = 0;
  }
  else {
    imageToShow += 1;
  }
}

function draw() {
  background(0);

  if (imageToShow == 0) {
    image(img1, 0, 0, 1000, 500);
  } else if (imageToShow == 1) {
    image(img2, 100, 0, 800, 600);
  } else if (imageToShow == 2) {
    image(img3, 100, 0, 800, 600);
  } else if (imageToShow == 3)
    image(img4, 100, -50, 800, 600);
}
