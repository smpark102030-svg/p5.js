function setup() {
  createCanvas(600, 400);
  colorMode(RGB, 255); 
}

function draw() {
  background(20, 22, 28); 

  noStroke();

  let moveX = sin(frameCount * 0.05) * 50; 
  let moveY = cos(millis() * 0.002) * 50;  
  let sizeChange = sin(frameCount * 0.05) * 30; 

  let startColor = color(63, 81, 181);
  let endColor = color(24, 255, 255);
  let colorAmt = (sin(millis() * 0.001) + 1) / 2

  fill(lerpColor(startColor, endColor, colorAmt));
  triangle(0 + moveX, 0, 400 + moveX, 0, 150 + moveX, 400);

  fill(255, 82, 82, 120);
  circle(480, 150 + moveY, 280 + sizeChange);

  fill(24, 255, 255);
  rect(180, 0 + moveY, 15, 400);
  
  fill(255, 215, 0);
  rect(0, 220 + moveY, 600, 12);

  fill(24, 255, 255);
  ellipse(250 + moveX, 320, 100 + sizeChange, 30 + sizeChange);

  fill(255, 215, 0);
  triangle(450, 280, 520 + sizeChange, 380, 380 - sizeChange, 380);

  fill(20, 22, 28); 
  circle(450, 345, 50 + sizeChange * 0.5);  
  
  let arcColor1 = color(255, 255, 0);
  let arcColor2 = color(255, 150, 0);
  fill(lerpColor(arcColor1, arcColor2, random(0, 1)));
  arc(160 + moveX, 170 + moveY, 100 + sizeChange, 100 + sizeChange, PI/16, radians(360));
  
  fill(0);
  circle(160 + moveX, 150 + moveY, 20);
  
  stroke(230, 180, 200);
  strokeWeight(10);
  line(50, 50 + moveY, 100, 100 + moveY);
  line(150, 50 + moveY, 150, 100 + moveY);
  line(250, 50 + moveY, 200, 100 + moveY);
  
  noStroke();
  
  fill(200, 170, 230);
  triangle(500, 50, 600, 220, 400, 220);
  fill(200, 200, 255);
  triangle(500, 75, 575, 220, 425, 220);
  fill(180, 240, 210);
  triangle(500, 100, 550, 220, 450, 220);
  fill(160, 255, 230);
  triangle(500, 125, 525, 220, 475, 220);
  
  stroke(255);
  strokeWeight(10);
  line(510, 220, 230 + moveX, 180 + moveY);
}

// 기존 코드들의 맨 아래에 이 함수를 추가해 주세요.
function keyPressed() {
  // 키보드에서 's' 또는 'S'를 누르면 5초 동안 녹화 후 저장
  if (key === 's' || key === 'S') {
    saveGif('myAnimation', 5); 
  }
}