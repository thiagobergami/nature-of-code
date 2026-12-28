class Terrain {
  constructor(p, spacing, width, depth) {
    if (![spacing, width, depth].every((value) => Number.isFinite(value) && value > 0)) {
      throw new RangeError('Terrain spacing, width, and depth must be positive finite numbers.');
    }

    this.p = p;
    this.width = width;
    this.depth = depth;
    this.columns = Math.ceil(width / spacing) + 1;
    this.rows = Math.ceil(depth / spacing) + 1;
    this.columnSpacing = width / (this.columns - 1);
    this.rowSpacing = depth / (this.rows - 1);
    this.heights = Array.from({ length: this.rows }, () => Array(this.columns).fill(0));
  }

  calculate(time = 0) {
    const p = this.p;

    for (let row = 0; row < this.rows; row++) {
      for (let column = 0; column < this.columns; column++) {
        const sample = p.noise(column * 0.1, row * 0.1, time);
        this.heights[row][column] = p.map(sample, 0, 1, -80, 80);
      }
    }
  }

  render() {
    const p = this.p;

    for (let row = 0; row < this.rows - 1; row++) {
      const y = row * this.rowSpacing - this.depth / 2;
      const nextY = (row + 1) * this.rowSpacing - this.depth / 2;
      p.beginShape(p.TRIANGLE_STRIP);
      for (let column = 0; column < this.columns; column++) {
        const x = column * this.columnSpacing - this.width / 2;
        p.vertex(x, y, this.heights[row][column]);
        p.vertex(x, nextY, this.heights[row + 1][column]);
      }
      p.endShape();
    }
  }
}
