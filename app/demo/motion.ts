import { createTimeline, stagger } from "animejs";
import { CubicBezierCurve3, Object3D, OrthographicCamera, Vector3 } from "three";

// Project the rotating stack and data paths into the SVG. Orthographic
// projection keeps the rounded faces affine and the UI text pixel-sharp.
export function animateMatch(root: HTMLElement, onLoop: () => void) {
  const camera = new OrthographicCamera(-330, 330, 280, -280, 0.1, 1500);
  camera.position.z = 800;
  camera.updateMatrixWorld();
  const planes = root.querySelectorAll("[data-plane]");
  const layers = root.querySelectorAll("[data-layer]");
  const paths = [
    [-207, 58, -182, -48, -104, -5, 0, 42],
    [180, 95, 183, 15, 134, 28, 0, 42],
    [15, -28, 15, -106, -83, -104, -83, -184],
  ].map(
    ([x, y, a, b, c, d, u, v]) =>
      new CubicBezierCurve3(
        new Vector3(x, y, 0),
        new Vector3(a, b, 0),
        new Vector3(c, d, 0),
        new Vector3(u, v, 0),
      ),
  );
  const sparks = root.querySelectorAll("[data-spark]");
  const model = new Object3D();
  const state = { angle: 0, lift: 0, flow: 0, pulse: 0 };
  const point = new Vector3();

  // Two interleaved spirals gather around the processor when the inputs meet.
  const orbit = Array.from(root.querySelectorAll("[data-orbit]"), (element, i) => {
    const turn = (Math.PI * 2 * i) / 32;
    const radius = 145 + (i % 2) * 18;
    return {
      element,
      position: new Vector3(Math.cos(turn) * radius, Math.sin(turn) * radius, 26 * Math.sin(turn * 3)),
    };
  });
  const pair = root.querySelectorAll("[data-pair]");
  const matched = root.querySelector("[data-matched]");
  const draw = () => {
    // Let the two amounts meet behind the stack as the input trails arrive.
    if (matched) {
      const flow = state.angle < (880 / 6500) * 2 * Math.PI ? 0 : state.flow;
      const t = Math.min(1, flow);
      const merge = Math.max(0, (t - 0.6) / 0.4);
      const reveal = Math.min(1, Math.max(0, (flow - 0.96) * 6));
      pair.forEach((chip, i) => {
        const x = (i ? 1 : -1) * (64 - 18 * t) * (1 - merge * merge);
        chip.setAttribute("transform", `translate(${x} ${merge * 36})`);
        chip.setAttribute("opacity", String(1 - merge * merge));
      });
      matched.setAttribute("opacity", String(reveal));
      matched.setAttribute("transform", `translate(0 ${100 * (1 - reveal)})`);
    }
    model.rotation.set(-1.024 + Math.sin(state.angle) * 0.07, 0, -Math.PI / 4 + Math.sin(state.angle) * 0.18);
    model.updateMatrixWorld();
    point.set(1, 0, 0).applyMatrix4(model.matrixWorld).project(camera);
    const first = [point.x * 330, -point.y * 280];
    point.set(0, -1, 0).applyMatrix4(model.matrixWorld).project(camera);
    const projection = `matrix(${first.join(" ")} ${point.x * 330} ${-point.y * 280} 0 0)`;
    planes.forEach((plane) => plane.setAttribute("transform", projection));
    layers.forEach((layer, i) =>
      layer.setAttribute(
        "transform",
        `translate(0 ${(1 - i) * (41 + state.lift) + Math.sin(state.angle + i * 0.3) * 4})`,
      ),
    );
    sparks.forEach((spark, i) => {
      const t = Math.max(0, Math.min(1, state.flow - (i % 3 === 2 ? 0.98 : 0) - Math.floor(i / 3) * 0.035));
      const p = paths[i % 3].getPoint(t, point).project(camera);
      spark.setAttribute(
        "transform",
        `translate(${330 + p.x * 330} ${268 - p.y * 280}) scale(${Math.sin(t * Math.PI) * (1 - i * 0.045)})`,
      );
    });
    model.rotation.z += state.angle;
    model.updateMatrixWorld();
    orbit.forEach(({ element, position }) => {
      const p = point
        .copy(position)
        .multiplyScalar(1.42 - 0.42 * state.pulse)
        .applyMatrix4(model.matrixWorld)
        .project(camera);
      element.setAttribute(
        "transform",
        `translate(${330 + p.x * 330} ${268 - p.y * 280}) scale(${state.pulse})`,
      );
    });
  };

  const inputs = root.querySelectorAll("[data-input]");
  return createTimeline({ loop: true, autoplay: false, onUpdate: draw, onLoop })
    .add(state, { angle: 2 * Math.PI, duration: 6500, ease: "linear" }, 0)
    .add(inputs, { y: [0, -10, 0], duration: 4400, ease: "inOutSine", delay: stagger(480) }, 0)
    .add(
      root.querySelector(".scan")!,
      { top: ["8%", "92%"], opacity: [0, 1, 1, 0], duration: 1180, ease: "inOutQuad" },
      0,
    )
    .add(state, { lift: [0, 17, 0], duration: 2900, ease: "inOutQuad" }, 350)
    .add(state, { flow: [0, 2.2], duration: 2950, ease: "linear" }, 880)
    .add(state, { pulse: [0, 1, 0], duration: 2200, ease: "inOutSine" }, 1050)
    .add(
      root.querySelector("[data-result]")!,
      { scale: [1, 1.055, 1], y: [0, -6, 0], duration: 920, ease: "outQuad" },
      3390,
    )
    .add(root.querySelector("[data-check]")!, { scale: [1, 0.8, 1.16, 1], duration: 720 }, 3520)
    .add(root.querySelectorAll("[data-amount]"), { opacity: [1, 0.08], duration: 180, ease: "inQuad" }, 6320);
}
