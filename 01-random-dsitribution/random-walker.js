// Random walker algorithm
// To make him walk more to right and down is just add more two movements (down and right) and make random to 6, instead 4.

function walkerSketch(p) {
  class Walker {
    constructor() {
      this.x = p.width / 2;
      this.y = p.height / 2;
      this.movements = [[1, 0], [-1, 0], [0, 1], [0, -1]];
    }

    show() {
      p.point(this.x, this.y);
    }

    step() {
      const [dx, dy] = p.random(this.movements);
      this.x += dx;
      this.y += dy;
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
    walker.step();
    walker.show();
  };
}

new p5(walkerSketch, 'random-walker');
