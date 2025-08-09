//Move the catcher with the left and right arrow keys to catch the falling objects. 

/*  COLORS
    Navy blue - #091c3b
    Off white - #f7f1df
    Dark red  - #660112
*/


/* VARIABLES */
let catcher, fallingObject;
let score = 0;

let font;


/* PRELOAD LOADS FILES */
function preload(){
  font = loadFont('FONTS/MYFONT.ttf');
}



/* SETUP RUNS ONCE */
function setup() {
  textFont(font);

  createCanvas(800,800);
  textAlign(CENTER);
  
  //Create catcher 
  catcher = new Sprite(200,380,180,20, 'k');
  catcher.color = color("#f7f1df");
  catcher.x = width/2;
  catcher.y = 620;
  
  //Create falling object
  fallingObject = new Sprite(100, 0, 20);
  fallingObject.color = color("#f7f1df");
  fallingObject.vel.y = 4;
 
}



/* DRAW LOOP REPEATS */
function draw() {
  
  background("#091c3b");

  // Draw directions to screen
  fill("#f7f1df")
  stroke("#f7f1df");
  textSize(18);
  strokeWeight(0);
  text("Move the \ncatcher with the \nleft and right \narrow keys to \ncatch the falling \nobjects.", 
       width-140, 30);

  // If fallingObject reaches bottom, move back to random pos @ top
      // And decrement score
  if (fallingObject.y >= height){
    fallingObject.y = 0;
    fallingObject.x = random(width);
    fallingObject.vel.y = random(1,5);

    score--;
  }

  // Move the catcher
  if (kb.pressing("left")){
    catcher.vel.x = -3;
  } else if (kb.pressing("right")){
    catcher.vel.x = 3;
  } else {
    catcher.vel.x = 0;
  }

  // Stop catcher at the edges of screen
  if (catcher.x < 50){
    catcher.x = 50;
  } else if (catcher.x > 750){
    catcher.x = 750;
  }

  // If fallingObject collides with catcher, move back to random position @ top
  if (fallingObject.collides(catcher)){
    fallingObject.y = 0;
    fallingObject.x = random(width);
    fallingObject.vel.y = random(1,5);
    fallingObject.direction = 'down';
    
    score++;
  }

  // Draw the score on the screen
  fill("#f7f1df");
  textSize(40);
  text("Score: " + score, 120, 50);
  
}