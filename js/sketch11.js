let img; 
let img2;


async function setup() {
createCanvas(windowWidth,windowHeight);
frameRate(20);

  img = await loadImage("img/drive-download-20260915T095753Z-1-001/img4.png");
  img2 = await loadImage("img/drive-download-20260915T095753Z-1-001/img6.png");

  angleMode(DEGREES);
  imageMode(CENTER);
  img.resize(500,500);
  img2.resize(500,500);

  background(54, 42, 37);
  noSmooth();
 
 
}

function draw() {
 for (let i= 0; i<100; i++){
  let x = random(width); 
  let y = random(height);

  let couleur = get(x,y)

  fill(red(couleur), green(couleur), blue(couleur), 25);

  let taille = random(15, 55);
  let decalageX = random(-15, 15);
  let decalageY = random(-15,15);

  circle(x + decalageX, y + decalageY, taille); 
}
}

function mousePressed() {
  let aleatoire = random(2);
  if(aleatoire < 1){
    dessin();
  } 
  if(aleatoire >= 1){
 dessin2();
  }
} 

function dessin(){
   push();
   translate(mouseX, mouseY);
   rotate(random(360));
   image(img, 0, 0);
   pop();
}

function dessin2(){
   push();
   translate(mouseX, mouseY);
   rotate(random(360));
   image(img2, 0, 0);
   
   pop();

}
