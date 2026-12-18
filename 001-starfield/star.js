/// <reference path="../types/global.d.ts" />

class Star {
  constructor() {
    this.x = random(-width, width);
    this.y = random(-height, height);
    this.z = random(width);
    this.size = random(1, 5);
    this.pz = this.z;
  }

  update(renderSpeed) {
    this.pz = this.z;
    this.z -= renderSpeed;

    if (this.z < 1) {
      this.z = width;
      this.pz = this.z;

      this.x = random(-width, width);
      this.y = random(-height, height);
    }
  }

  draw() {
    fill(255);
    noStroke();

    let sx = map(this.x / this.z, 0, 1, 0, width);
    let sy = map(this.y / this.z, 0, 1, 0, height);
    let rad = map(this.z, 0, width, 2.3, 0.1);
    let size = this.size * rad;

    ellipse(sx, sy, size, size);

    let px = map(this.x / this.pz, 0, 1, 0, width);
    let py = map(this.y / this.pz, 0, 1, 0, height);

    stroke(255);
    line(px, py, sx, sy);
  }
}
