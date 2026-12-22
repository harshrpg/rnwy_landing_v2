// The same plane is used for all the faces, projected by the orthographic
// camera in motion.ts. Stacking the contours gives the glass a bevel.
const still = "matrix(.707 .368 -.707 .368 0 0)";

export function Stack() {
  return (
    <g transform="translate(330 268)">
      <defs>
        <rect id="plate" x="-96" y="-96" width="192" height="192" rx="36" />
        <use id="edge-face" href="#plate" data-plane="" transform={still} />
        <linearGradient id="glass" x2="0.85" y2="0.9">
          <stop stopColor="white" />
          <stop offset=".46" stopColor="#f5ffe7" />
          <stop offset="1" stopColor="#b6e392" />
        </linearGradient>
        <linearGradient id="edge">
          <stop stopColor="#6d9a69" />
          <stop offset=".05" stopColor="#e9ffd3" />
          <stop offset=".16" stopColor="#a4cb84" />
          <stop offset=".42" stopColor="#b2df90" />
          <stop offset=".5" stopColor="#ebffce" />
          <stop offset=".6" stopColor="#87b769" />
          <stop offset=".9" stopColor="#659557" />
          <stop offset=".96" stopColor="#c9f39d" />
          <stop offset="1" stopColor="#638654" />
        </linearGradient>
        <linearGradient id="jade">
          <stop stopColor="#0d3128" />
          <stop offset=".08" stopColor="#386950" />
          <stop offset=".42" stopColor="#204635" />
          <stop offset=".5" stopColor="#548765" />
          <stop offset=".6" stopColor="#163e30" />
          <stop offset=".92" stopColor="#082a20" />
          <stop offset="1" stopColor="#366448" />
        </linearGradient>
        <filter id="soft" x="-60%" y="-80%" width="220%" height="260%">
          <feGaussianBlur stdDeviation="13" />
        </filter>
        <path id="wing" d="M-59 -36 66 0 -59 36 -20 0Z" />
      </defs>
      <ellipse rx="114" ry="43" cy="106" fill="#326329" opacity=".23" filter="url(#soft)" />
      {["#346548", "#aff485", "url(#glass)"].map((fill, i) => (
        <g key={fill} data-layer="" transform={`translate(0 ${(1 - i) * 41})`}>
          <g fill={i === 0 ? "url(#jade)" : "url(#edge)"}>
            {Array.from({ length: 10 }, (_, j) => (
              <g key={j} transform={`translate(0 ${20 - j * 2})`}>
                <use href="#edge-face" />
              </g>
            ))}
          </g>
          <g data-plane="" transform={still}>
            <use href="#plate" fill={fill} stroke={i === 0 ? "#70ac7d" : "white"} strokeWidth="2" />
            <use href="#plate" fill="none" stroke="#fff" opacity=".55" transform="scale(.95)" />
            {i === 2 ? (
              <g transform="rotate(-16)">
                <use href="#wing" fill="#679665" transform="translate(3 3)" />
                <use href="#wing" fill="#184734" />
              </g>
            ) : (
              <use href="#plate" fill="#093825" opacity=".52" filter="url(#soft)" transform="scale(.82)" />
            )}
          </g>
        </g>
      ))}
    </g>
  );
}
