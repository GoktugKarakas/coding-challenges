/// <reference path="../types/global.d.ts" />

let slider;
let stars = [];

function setup() {
  const canvas = createCanvas(windowWidth * 0.5, windowHeight * 0.5);
  canvas.parent("container");

  slider = createSlider(0, 100);
  slider.parent("container");

  for (let i = 0; i < 300; i++) {
    stars.push(new Star());
  }
}

function draw() {
  let renderSpeed = slider.value();
  background(10);
  translate(width / 2, height / 2);
  for (const star of stars) {
    star.update(renderSpeed);
    star.draw();
  }
}
