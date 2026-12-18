/// <reference path="../types/global.d.ts" />

class Star {
  constructor(x, y, size) {
    this.x = x;
    this.y = y;
    this.size = size;
  }

  draw() {
    fill(255);
    noStroke();
    ellipse(this.x, this.y, this.size);
  }
}
