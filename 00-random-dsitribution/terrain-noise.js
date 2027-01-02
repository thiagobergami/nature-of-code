function terrainNoise(p) {
  let land;
  let noiseTime = 0;
  let theta = 0;

  p.setup = () => {
    p.createCanvas(800, 600, p.WEBGL);
    land = new Terrain(p, 20, 800, 400);
  };

  p.draw = () => {
    land.calculate(noiseTime);
    p.background(255);
    p.push();
    p.translate(0, 20, -200);
    p.rotateX(p.PI / 3);
    p.rotateZ(theta);
    p.noFill();
    p.stroke(60);
    land.render();
    p.pop();

    noiseTime += 0.02;
    theta += 0.0025;
  };
}

new p5(terrainNoise, 'terrain-noise');
