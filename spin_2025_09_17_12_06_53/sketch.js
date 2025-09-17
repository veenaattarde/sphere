function setup() {
  createCanvas(400, 400, WEBGL);
}

function draw() {
  background(220);
  
  rotateY(frameCount * 0.02);
  
  sphere(40);
  
  translate(40,30,-20);
  
  sphere(50);
}