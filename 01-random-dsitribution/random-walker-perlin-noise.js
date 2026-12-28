// Random walker algorithm
// To make him walk more to right and down is just add more two movements (down and right) and make random to 6, instead 4.

function walkerSketchPerlinNoise(p) {
  const stepSize = 1;

  class Walker {
    constructor() {
      this.x = p.width / 2;
      this.y = p.height / 2;
      //this.movements = [[stepSize, 0], [-stepSize, 0], [0, stepSize], [0, -stepSize]];
      this.tx = 0;
      this.ty = 10000;
    }

    show() {
      p.point(this.x, this.y);
    }

/*     step() {
      const followMouse = p.random(1);
      if (followMouse < 0.0) {
        const dx = p.mouseX - this.x;
        const dy = p.mouseY - this.y;
        const distance = Math.hypot(dx, dy);
        const scale = stepSize / Math.max(stepSize, distance);

        this.x += dx * scale;
        this.y += dy * scale;
        return;
      }

      const [dx, dy] = p.random(this.movements);
      this.x += dx;
      this.y += dy;
    } */

    perlinStep() {
      this.x = map(noise(this.tx), 0, 1, 0, p.width);
      this.y = map(noise(this.ty), 0, 1, 0, p.height);
      this.tx += 0.01;
      this.ty += 0.01;
    }
  }

  let walker;

  p.setup = function () {
    p.createCanvas(640, 240);
    p.background(255);
    p.stroke(0);
    walker = new Walker();
  };

  p.draw = function () {
    walker.perlinStep();
    walker.show();
  };
}

new p5(walkerSketchPerlinNoise, 'random-walker-perlin-noise');
