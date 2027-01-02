function bouncingBall(p) {
  let x = 100;
  let y = 100;
  let xspeed = 2.5;
  let yspeed = 2;

  p.setup = () => {
    p.createCanvas(800, 600);
  }

  p.draw = () => {
    p.background(255);

    x = x + xspeed;
    y = y + yspeed;

    if (x > p.width || x < 0) {
      xspeed = xspeed * -1;
    }

    if (y > p.height || y < 0) {
      yspeed = yspeed * -1;
    }

    p.stroke(0)
    p.fill(127)
    p.circle(x, y, 48);
  }
}

new p5(bouncingBall, 'bouncing-ball');
