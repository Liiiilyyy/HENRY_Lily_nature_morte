let img; 
let img2;
let x = 0;
let nbrPixel = 10

async function setup() {

createCanvas(windowWidth,windowHeight);
  img = await loadImage("img/drive-download-20260915T095753Z-1-001/img.png");
  img2 = await loadImage("img/drive-download-20260915T095753Z-1-001/img2.png");
  angleMode(DEGREES);
  imageMode(CENTER);
  img.resize(500,500);
  img2.resize(500,500);
  // img.filter(GRAY);
  // img.filter(INVERT);
  colorMode(HSL)
  background(150,50,50)
  noSmooth()
  // frameRate(10)

  
}
let y = 0;
function draw() {
  let x = 0;
  let tailleBande = 40;
  let screen = get(x, y, width, tailleBande);
  imageMode(CORNER);
  let decalage = random(-50,50);
  image(screen, x + random(-decalage,decalage), y);

  y += tailleBande;
  if (y > height) {
    y = 0;
  }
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

   lignesVerticales(img);
   pop();
}

function dessin2(){
  // tint(50 + random(80),100,50);
   push();
 //  blendMode(MULTIPLY);
   translate(mouseX, mouseY);
   rotate(random(360));
   image(img2, 0, 0);

   lignesVerticales(img);
   
   pop();

}

function lignesVerticales(source){
    push();
    imageMode(CORNER);

    let x = 0; 

    while (x < source.width) {

        let largeur = floor(random(5, 25));
        let decalage = random(-60, 60);

        image(
            source,
            -source.width /2 + x + decalage,
            -source.height / 2,
            largeur,
            source.height,
            x,
            0,
            largeur,
            source.height
        );
        
        x += largeur;
    }
    pop();
}