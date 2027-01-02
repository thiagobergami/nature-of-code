function gaussianSketch(p) {
  p.setup = function () {
    p.createCanvas(640, 240);
    p.background(255);
    p.noStroke();
    p.fill(0, 10);
  };

  p.draw = function () {
    const x = p.randomGaussian(p.width / 2, 60);
    p.circle(x, p.height / 2, 80);
  };
}

new p5(gaussianSketch, 'random-gaussian');
