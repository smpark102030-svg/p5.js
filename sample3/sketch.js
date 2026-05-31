function setup() {
  createCanvas(600, 400);
}

function draw() {
  background(20, 22, 28); 

  noStroke();

  fill(63, 81, 181);
  triangle(0, 0, 400, 0, 150, 400);

  fill(255, 82, 82, 120);
  circle(480, 150, 280);

  fill(24, 255, 255);
  rect(180, 0, 15, 400);
  
  fill(255, 215, 0);
  rect(0, 220, 600, 12);

  fill(24, 255, 255);
  ellipse(250, 320, 100, 30);

  fill(255, 215, 0);
  triangle(450, 280, 520, 380, 380, 380);

  fill(20, 22, 28); 
  circle(450, 345, 50);  
  
  fill(255,255,0);
  arc(160, 170, 100, 100, PI/16, radians(360));
  
  fill(0);
  circle(160, 150, 20);
  
  stroke(230, 180, 200);
  strokeWeight(10);
  line(50, 50, 100, 100);
  line(150, 50, 150, 100);
  line(250, 50, 200, 100);
  
  noStroke();
  
  fill(200, 170, 230);
  triangle(500, 50, 600, 220, 400,220);
  fill(200, 200, 255);
  triangle(500, 75, 575, 220, 425, 220);
  fill(180, 240, 210);
  triangle(500, 100, 550, 220, 450, 220);
  fill(160, 255, 230);
  triangle(500, 125, 525, 220, 475, 220);
  
  stroke(255);
  strokeWeight(10);
  line(510, 220, 230, 180);



}