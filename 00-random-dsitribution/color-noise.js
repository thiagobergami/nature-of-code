function colorNoise(p) {
  let xStep;
  let yStep;
  let noiseTime = 0.1;

  p.setup = function () {
    p.createCanvas(800, 600);
    p.colorMode(p.HSB);
    xStep = p.random(0.005, 0.02);
    yStep = p.random(0.005, 0.02);
  };

  p.draw = function () {
    p.loadPixels();

    for (let y = 0; y < p.height; y++) {
      for (let x = 0; x < p.width; x++) {
        const sample = p.noise(x * xStep, y * yStep, noiseTime);
        const hue = p.map(sample, 0, 1, 0, 360);
        const brightness = p.map(sample, 0, 1, 0, 100);
        p.set(x, y, p.color(hue, 100, brightness));
      }
    }

    p.updatePixels();
    noiseTime += 0.02;
  };
}

new p5(colorNoise, "color-noise");
