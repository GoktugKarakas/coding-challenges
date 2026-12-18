/// <reference path="../types/global.d.ts" />

class Star {
  constructor() {
    this.x = random(-width, width);
    this.y = random(-height, height);

    this.depth = random(width);
    this.pDepth = this.depth;

    this.size = random(1, 5);
  }

  update(renderSpeed) {
    this.pDepth = this.depth;
    this.depth -= renderSpeed;

    if (this.depth < 1) {
      this.depth = width;
      this.pDepth = this.depth;

      this.x = random(-width, width);
      this.y = random(-height, height);
    }
  }

  draw() {
    fill(255);
    noStroke();

    const sx = (this.x / this.depth) * width;
    const sy = (this.y / this.depth) * height;
    const scale = map(this.depth, 0, width, 2.3, 0.1);
    const baseSize = this.size * scale;
    ellipse(sx, sy, baseSize, baseSize);

    const px = (this.x / this.pDepth) * width;
    const py = (this.y / this.pDepth) * height;
    stroke(255);
    line(px, py, sx, sy);
  }
}
