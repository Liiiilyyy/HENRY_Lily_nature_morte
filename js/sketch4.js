let img; 
let img2;
let x = 0;
let nbrPixel = 10


async function setup() {
createCanvas(windowWidth,windowHeight);
  img = await loadImage("img/drive-download-20260915T095753Z-1-001/vases.png");
  img2 = await loadImage("img/drive-download-20260915T095753Z-1-001/fleur.png");
  angleMode(DEGREES);
  imageMode(CENTER);
  img.resize(500,500);
  img2.resize(500,500);
  // img.filter(GRAY);
  // img.filter(INVERT);
  colorMode(HSL)
  background(150,50,50)
  noSmooth();
  // frameRate(10)

  
}

function draw() {
   let x = random(width);
  let y = random(height);
  let dimension = 30;
  
  frag = get(x, y, dimension, dimension);

 
  image(frag, x, y);

}


 function mousePressed() {
  let aleatoire = random(2);
  if(aleatoire<1){
 dessin();
  }
  if(aleatoire>=1){
 dessin2();
  }
} 

function dessin(){
   //tint(random(80),100,50);
   push();
  // blendMode(LIGHTEST);
   translate(mouseX, mouseY);
   rotate(random(360));
   image(img, 0, 0);
   pop();
}

function dessin2(){
  // tint(50 + random(80),100,50);
   push();
 //  blendMode(MULTIPLY);
   translate(mouseX, mouseY);
   rotate(random(360));
   image(img2, 0, 0);
   pop();

}
