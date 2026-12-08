let img; 
let img2;


async function setup() {
createCanvas(windowWidth,windowHeight);
frameRate(10);

  img = await loadImage("img/drive-download-20260915T095753Z-1-001/img.png");
  img2 = await loadImage("img/drive-download-20260915T095753Z-1-001/img2.png");

  angleMode(DEGREES);
  imageMode(CENTER);
  img.resize(500,500);
  img2.resize(500,500);

  background(54, 42, 37);
  //noStroke();
 
 
}

function draw() {
    fill(54, 42, 37, 25);

 for (let i= 0; i<100; i++){
  let x = random(width); 
  let y = random(height);
  let taille = random(10, 50);

  circle(x, y, taille); 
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
