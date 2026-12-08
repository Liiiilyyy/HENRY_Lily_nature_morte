let y = 30;
let x = 30;

async function setup() {
   createCanvas(windowWidth, windowHeight);
   background(255)
   frameRate(50);
}

function draw() {

  noStroke();

  let aleatoire = random(1);
  print(aleatoire);
  
  
  if (aleatoire < 0.02) {
    fill(255,43,0,50)
  }

  if (aleatoire > 0.02 && aleatoire < 0.1) {
   fill(139,84,187,50)
  }

  if (aleatoire > 0.1 && aleatoire < 0.8) {
  fill(102,52,25,50)  
  }

  if (aleatoire > 1) {
  fill(227,81,38,50)
  }

// fill(random(255,43,0,100), random(184,165,255,50), random(211,217,0,50))

  rect(x + random(-5, 5), y, 200, 30);

  y = y + 30 + random(-5, 5);

  if (y > windowHeight-30) {
    x = x + 250;
    y = 30;
  }
  
  }


  //  noStroke() ;
  //  fill(137, 193, 201, 125);
  //  rect(x + random(-8, 8), y, 150, 30);

  //  y = y + 30 + random(-1,1);
   
  // if (y > height){
  //   x = x + 155;
  //   y = 30;
  //  }





 