function setup() {
  createCanvas(800, 600).parent('random-distribution');
  noLoop();
}

function acceptRejectRandom(binCount) {
  while (true) {
    let r1 = random(binCount);
    let r2 = random(binCount);
    if (r2 < r1) {
      return r1;
    }
  }
}

function countRandom(binCount, sampleSize) {
  const counts = Array(binCount).fill(0);
  console.log(counts)
  for (let i = 0; i < sampleSize; i++) {
    const value = floor(acceptRejectRandom(binCount));
    counts[value]++;
  }

  return counts;
}

function draw() {
  const counts = countRandom(20, 1000);
  const left = 32;
  const right = width - 32;
  const baseline = height - 56;
  const barWidth = (right - left) / counts.length;
  const pixelsPerCount = (baseline - 28) / Math.max(...counts);

  background(255);
  stroke('#1f2937');
  line(left, baseline, right, baseline);

  noStroke();
  textAlign(CENTER);
  textSize(13);

  for (let value = 0; value < counts.length; value++) {
    const x = left + value * barWidth;
    const barHeight = counts[value] * pixelsPerCount;
    const barTop = baseline - barHeight;
    const centerX = x + barWidth / 2;

    fill('#315a8a');
    rect(x + 2, barTop, barWidth - 4, barHeight);

    fill('#1f2937');
    text(counts[value], centerX, barTop - 6);
    text(value, centerX, baseline + 18);
  }

  text('Sampled integer', width / 2, baseline + 42);
}
