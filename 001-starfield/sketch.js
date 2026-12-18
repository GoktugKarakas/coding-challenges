/// <reference path="../types/global.d.ts" />
// @ts-check

let slider;

function setup() {
  const canvas = createCanvas(windowWidth * 0.5, windowHeight * 0.5);
  canvas.parent("container");

  slider = createSlider(0, 100, 50);
  slider.parent("container");
}

function draw() {
  background(10);
}
