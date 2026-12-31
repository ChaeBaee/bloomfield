export function network(seed = 123) {
  function random() {
    seed = (seed * 16807) % 2147483647;
    return seed / 2147483647;
  }
  const nodes = Array.from({ length: 12 }, () =>
    Array.from({ length: 4 }, () => random() * 2 - 1),
  );
  let bias = 0;
  const hidden = new Float64Array(nodes.length);
  function predict(x, y) {
    let z = bias;
    for (let i = 0; i < nodes.length; i++) {
      const w = nodes[i];
      hidden[i] = Math.tanh(x * w[0] + y * w[1] + w[2]);
      z += hidden[i] * w[3];
    }
    return 1 / (1 + Math.exp(-z));
  }
  function epoch(points, rate) {
    const batch = points.slice();
    for (let j = batch.length - 1; j >= 0; j--) {
      const k = Math.floor(random() * (j + 1)),
        [x, y, t] = batch[k];
      batch[k] = batch[j];
      const delta = rate * (t - predict(x, y));
      bias += delta;
      nodes.forEach((w, i) => {
        const h = hidden[i],
          d = delta * w[3] * (1 - h * h);
        w[3] += delta * h;
        w[2] += d;
        w[0] += d * x;
        w[1] += d * y;
      });
    }
  }
  return { predict, epoch };
}
export function dataset(mode) {
  if (mode === 2) return [];
  return Array.from({ length: 72 }, (_, i) => {
    const angle = 2.4 * i,
      r = i < 24 ? 0.21 + 0.16 * Math.sin(i) : 0.76 + 0.15 * Math.sin(i * 7),
      x = r * Math.cos(angle),
      y = r * Math.sin(angle);
    return [x, y, Number(mode ? x * y > 0 : i < 24)];
  });
}
