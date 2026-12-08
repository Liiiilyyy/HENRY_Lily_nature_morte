let img; 
let img2;
let x = 0;
let nbrPixel = 10
let choix =0
let graine =0;

async function setup() {

createCanvas(windowWidth,windowHeight);
  img = await loadImage("img/drive-download-20260915T095753Z-1-001/img4.png");
  img2 = await loadImage("img/drive-download-20260915T095753Z-1-001/img6.png");
  angleMode(DEGREES);
  imageMode(CORNER);
  img.resize(500,500);
  img2.resize(500,500);
  // img.filter(GRAY);
  // img.filter(INVERT);
  colorMode(HSL)
  background(345, 100, 25)
  noSmooth()
  // frameRate(10)

  
}
let y = 0;
function draw() {
  let x = 0;
  let tailleBande = 40;
  let screen = get(x, y, width, tailleBande);
  imageMode(CENTER);
  let decalage = random(-20,20);
  image(screen, x + random(-decalage,decalage), y);

  y += tailleBande*0.2;
  if (y > height) {
    y = 0;
  }


  lignesVerticales2()


  if(mouseIsPressed){
    if(choix==1){
dessin(graine);
    }

    if(choix==2){
      dessin2(graine);
    }
    }

    

}

 function mousePressed() {
  graine = random(288888888)
  let aleatoire = random(2);
  if(aleatoire<1){
 choix=1
  }
  if(aleatoire>=1){
 choix =2;
  }

  
} 

function dessin(seed){
   //tint(random(80),100,50);
   push();
  // blendMode(LIGHTEST);

  randomSeed(seed)
   translate(mouseX, mouseY);
   rotate(random(360));
   image(img, 0, 0);

  // lignesVerticales(img);
   pop();
}

function dessin2(seed){
  // tint(50 + random(80),100,50);
   push();
 //  blendMode(MULTIPLY);
 randomSeed(seed)
   translate(mouseX, mouseY);
   rotate(random(360));
   image(img2, 0, 0);

  // lignesVerticales(img);
   
   pop();

}

function lignesVerticales(){
  push();
  imageMode(CORNER);

  for (let x = 0; x < img.width; x += 20) {
    let decalage = random(-60, 60);

    image(
      img,
      -img.width /2 + x + decalage,
      -img.height / 2,
      20,
      img.height,
      x, 0, 20, img.height
   );
 }
 
 pop();

}


let x2=0;
function lignesVerticales2(){


  let y= 0;
  let tailleBande = 40;
  let screen = get(x, y,tailleBande,height);
  imageMode(CORNER);
  let decalage = random(-50,50);
  image(screen, x , y+ random(-decalage,decalage));

  x += tailleBande;
  if (x > width) {
    x = 0;
  }

  }