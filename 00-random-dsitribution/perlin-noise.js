function perlinNoise(p) {
  let noiseTime = 0;

  p.setup = function () {
    p.createCanvas(800, 600);
    p.background(255);
    p.noStroke();
    p.fill(0, 10);
  };

  p.draw = function () {
    const x = p.map(p.noise(noiseTime), 0, 1, 0, p.width);
    p.ellipse(x, 180, 16, 16);
    noiseTime += 0.01;
  };
}

new p5(perlinNoise, 'perlin-noise');
