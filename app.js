import * as core from "./engine.js";
const $ = (id) => document.getElementById(id),
  canvas = $("art"),
  ctx = canvas.getContext("2d"),
  status = $("status");
$("save").onclick = () => {
  const a = document.createElement("a");
  a.download = "Bloomfield.png";
  a.href = canvas.toDataURL();
  a.click();
};
let points,
  model,
  epochs,
  active = false,
  kind = 1;
function render() {
  for (let j = 0; j < 660; j += 6)
    for (let i = 0; i < 900; i += 6) {
      const p = model.predict(i / 450 - 1, j / 330 - 1);
      ctx.fillStyle =
        "rgb(" +
        Math.round(120 - 94 * p) +
        "," +
        Math.round(73 + 87 * p) +
        "," +
        Math.round(160 - 18 * p) +
        ")";
      ctx.fillRect(i, j, 6, 6);
    }
  let hits = 0;
  for (const [x, y, t] of points) {
    hits += Number(model.predict(x, y) >= 0.5 === Boolean(t));
    ctx.save();
    ctx.translate(450 * (1 + x), 330 * (1 + y));
    ctx.rotate(Math.PI / 4);
    ctx.beginPath();
    if (t) ctx.arc(0, 0, 10, 0, 7);
    else ctx.rect(-9, -9, 18, 18);
    ctx.fillStyle = t ? "#88f1cd" : "#edafff";
    ctx.fill();
    ctx.lineWidth = 3;
    ctx.strokeStyle = "#101422";
    ctx.stroke();
    ctx.restore();
  }
  $("score").textContent = points.length
    ? Math.round((100 * hits) / points.length) + "%"
    : "—";
  status.textContent =
    epochs + " epochs · " + points.length + " points · 12 hidden units";
  $("train").disabled = !points.length;
}
function toggle(on) {
  active = on;
  $("train").textContent = on ? "Pause training" : "Train model";
}
function frame() {
  if (active) {
    for (let i = 0; i < 3; i++) model.epoch(points, +$("lr").value);
    epochs += 3;
    render();
  }
  requestAnimationFrame(frame);
}
function reset(n = 0) {
  toggle(false);
  model = core.network();
  epochs = 0;
  while (epochs < n) {
    model.epoch(points, +$("lr").value);
    epochs++;
  }
  render();
}
$("data").onchange = () => {
  points = core.dataset($("data").selectedIndex);
  reset();
};
$("reset").onclick = () => reset();
$("train").onclick = () => toggle(!active);
function pick(t) {
  kind = t;
  $("a").setAttribute("aria-pressed", !!t);
  $("b").setAttribute("aria-pressed", !t);
}
$("a").onclick = () => pick(1);
$("b").onclick = () => pick(0);
pick(1);
canvas.onclick = (e) => {
  const r = canvas.getBoundingClientRect();
  points.push([
    (2 * (e.clientX - r.left)) / r.width - 1,
    (2 * (e.clientY - r.top)) / r.height - 1,
    kind,
  ]);
  render();
};
$("lr").oninput = () => {
  $("rate").value = $("lr").value;
};
$("lr").oninput();
points = core.dataset(0);
reset(60);
frame();
