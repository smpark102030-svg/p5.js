let hairColor;
let eyeX1, eyeY1, eyeX2, eyeY2;
let bgColor;

function setup() {
  createCanvas(600, 400);
  hairColor = color(80, 50, 30);
  bgColor = color(240, 245, 250);
  eyeX1 = 270;
  eyeY1 = 170;
  eyeX2 = 330;
  eyeY2 = 170;
  
}

function draw() {
  background(bgColor);

  // 몸통
  fill(120, 125, 120);
  noStroke();
  ellipse(300, 400, 253, 233);

  // 자켓
  stroke(50);
  strokeWeight(2);
  line(300, 280, 300, 400);

  stroke(220);
  strokeWeight(7);
  
  // 왼쪽 어깨
  line(247, 300, 200, 340);
  line(247, 320, 200, 360);
  line(247, 340, 200, 380);

  // 오른쪽 어깨
  line(353, 300, 400, 340);
  line(353, 320, 400, 360);
  line(353, 340, 400, 380);

  // 목
  noStroke();
  fill(255, 224, 205);
  rect(280, 240, 40, 47);

  // 뒷머리
  fill(hairColor);
  ellipse(300, 147, 147, 133);
  rect(233, 133, 133, 67);

  // 귀
  fill(255, 224, 205);
  ellipse(240, 180, 20, 30);
  ellipse(360, 180, 20, 30);

  // 얼굴 형
  fill(255, 224, 205);
  ellipse(300, 180, 120, 160);
  
  // 앞머리
  fill(hairColor);
  rect(247, 100, 107, 33);

  // 눈썹
  stroke(60, 40, 20);
  strokeWeight(3);
  line(260, 153, 283, 157);
  line(340, 153, 317, 157);

  // 눈
  stroke(0);
  strokeWeight(1);
  fill(255);
  ellipse(270, 170, 20, 10);
  ellipse(330, 170, 20, 10);
  
  fill(30); //눈동자
  noStroke();
  ellipse(eyeX1, eyeY1, 12, 12);
  ellipse(eyeX2, eyeY2, 12, 12);
  
  // 코
  stroke(210, 170, 150);
  strokeWeight(3);
  noFill();
  line(300, 185, 290, 210);
  line(290, 210, 300, 210);
  
  //입
  stroke(200, 120, 120);
  fill(200, 120, 120);
  strokeWeight(3);
  ellipse(300, 230, 10, 10);
  
  //선글라스
  fill(0);
  ellipse(270, 140, 50, 30);
  ellipse(330, 140, 50, 30);
  stroke(0);
  strokeWeight(5);
  line(270, 140, 330, 140);
  
  if(mouseIsPressed){
    hairColor = color(random(255), random(255), random(255));
  }
  else{
    hairColor = color(80, 50, 30);
  }
  
  }

// 상단에 변수 하나 추가 (중복 실행 방지용)
let isexporting = false;

function keyPressed() {
  // 1. 눈동자 이동
  if (keyCode === LEFT_ARROW) {
    eyeX1 -= 2; eyeX2 -= 2;
  } else if (keyCode === RIGHT_ARROW) {
    eyeX1 += 2; eyeX2 += 2;
  } else if (keyCode === UP_ARROW) {
    eyeY1 -= 2; eyeY2 -= 2;
  } else if (keyCode === DOWN_ARROW) {
    eyeY1 += 2; eyeY2 += 2;
  }
  
  // 2. 배경색 변경
  if (key === 'r') {
    bgColor = color(random(255), random(255), random(255));
  } else if (key === ' ') {
    bgColor = color(240, 245, 250);
  }
  
  // 3. GIF 저장 (중복 실행 방지 로직 추가)
  if (key === 's' || key === 'S') {
    if (!isexporting) { // 현재 저장 중이 아닐 때만 실행
      isexporting = true;
      console.log("녹화 시작...");
      
      saveGif('mySketch', 10);
      
      // 5초 뒤에 다시 저장할 수 상태로 변경 (녹화 시간과 맞춰주세요)
      setTimeout(() => {
        isexporting = false;
        console.log("녹화 완료!");
      }, 5500); 
    }
  }
}

