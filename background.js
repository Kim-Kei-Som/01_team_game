function drawBackground() {
  noStroke();
  let block = 20; // 마인크래프트 1블록 크기 (20x20 픽셀)

  // 1. 픽셀 스타일 하늘 (위에서 아래로 밝아지는 계단식 그라데이션)
  for (let y = 0; y < height; y += block) {
    let inter = map(y, 0, height * 0.75, 0, 1);
    let skyColor = lerpColor(color(115, 165, 255), color(185, 220, 255), inter);
    fill(skyColor);
    rect(0, y, width, block);
  }

  // 2. 우측 상단 마인크래프트 사각형 햇님
  let sunX = width - block * 5;
  let sunY = block * 2;
  fill(255, 235, 120, 80); // 바깥 빛무리
  rect(sunX - block * 0.5, sunY - block * 0.5, block * 3, block * 3);
  fill(255, 245, 150);     // 중간 햇빛
  rect(sunX, sunY, block * 2, block * 2);
  fill(255, 255, 230);     // 중심 하얀 코어
  rect(sunX + block * 0.5, sunY + block * 0.5, block, block);

  // 3. 천천히 흘러가는 납작한 픽셀 구름 3덩이
  fill(255, 255, 255, 220);
  let cloudSpeed = frameCount * 0.3;
  for (let i = 0; i < 3; i++) {
    let cx = ((i * 220 + cloudSpeed) % (width + 160)) - 120;
    let cy = block * (2 + i * 2);
    // 블록 단위로 딱딱 끊어지게 스냅(snap) 처리
    cx = floor(cx / 4) * 4;
    rect(cx, cy, block * 4, block);
    rect(cx + block, cy - block * 0.5, block * 2, block * 0.5);
  }

  // 4. 하단 지형 (돌 블록 -> 흙 블록 -> 잔디 블록)
  let groundY = height - block * 4; // 바닥 높이 기준선

  for (let x = 0; x < width; x += block) {
    // 지형 높낮이에 약간의 단차 주기 (noise 활용)
    let hill = floor(noise(x * 0.01) * 3) * block;
    let surfaceY = groundY - hill;

    // (1) 맨 위 잔디 블록 (초록 윗면 + 흙 아랫면)
    fill(106, 170, 64); // 잔디 초록색
    rect(x, surfaceY, block, block * 0.35);
    fill(134, 96, 67);  // 흙 갈색
    rect(x, surfaceY + block * 0.35, block, block * 0.65);

    // (2) 그 아래 순수 흙 블록 2층
    for (let y = surfaceY + block; y < height; y += block) {
      if (y < height - block * 1.5) {
        fill(134, 96, 67);
        rect(x, y, block, block);
        // 흙 블록 질감용 작은 픽셀 점
        fill(110, 76, 52);
        rect(x + 4, y + 6, 4, 4);
        rect(x + 12, y + 12, 4, 4);
      } else {
        // (3) 맨 아래쪽 기반암/돌 블록 층
        fill(125, 125, 125);
        rect(x, y, block, block);
        fill(95, 95, 95);
        rect(x + 2, y + 4, 8, 4);
        rect(x + 10, y + 12, 6, 4);
      }
    }

    // 5. 잔디 블록 위에 자라난 픽셀 풀잎 (살짝 흔들림)
    if (floor(noise(x * 0.5) * 10) % 2 === 0) {
      let sway = sin(frameCount * 0.05 + x) > 0 ? 2 : 0;
      fill(86, 148, 48);
      rect(x + 4 + sway, surfaceY - 8, 4, 8);
      rect(x + 12 + sway, surfaceY - 12, 4, 12);
    }
  }
}