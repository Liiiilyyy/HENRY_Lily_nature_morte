
async function setup() {

createCanvas(windowWidth,windowHeight);
  img = await loadImage("img/drive-download-20260915T095753Z-1-001/img.png");
  img2 = await loadImage("img/drive-download-20260915T095753Z-1-001/img2.png");
  for(let i=0; i<400; i+=20){
    ellipse(i,50,30)
  }
  angleMode(DEGREES);
  imageMode(CENTER);
  img.resize(500,500);
  img2.resize(500,500);
  // img.filter(GRAY);
  // img.filter(INVERT);
  colorMode(HSL)
  background(180,50,50)
  noSmooth();
frameRate(10)

  
}
let nbrPixel = 50; 
function draw() {
  for (let i = 0; i <= nbrPixel; i++) {
  
  stroke(random(120,240), 45, 55);
  strokeWeight(random(5, 20));
  
    point(random(width), random(height));
  }
}




 function mousePressed() {
     let ecran = get(); 
  ecran.resize(width - 600, 0);
  image(ecran, width / 2, height / 2);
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