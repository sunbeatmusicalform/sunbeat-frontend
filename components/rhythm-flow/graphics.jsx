export function Arrow({ diagonal = false, ...props }) {
  return <svg viewBox="0 0 20 20" width="20" height="20" fill="none" aria-hidden="true" {...props}>
    <path d={diagonal ? "M5 15 15 5M6 5h9v9" : "M3.5 10h12m-5-5 5 5-5 5"} stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round"/>
  </svg>;
}

export function Signal({ className = "", variant = "encontro" }) {
  const paths = Array.from({ length: 26 }, (_, index) => {
    const p = index / 25;
    const yIn = 43 + p * 279;
    const yOut = variant === "saida" ? 58 + p * 260 : 159 + p * 71;
    const start = variant === "saida" ? 160 + p * 66 : yIn;
    const turn = 210 + p * 144;
    const bend = `M-20,${start} H${turn} C${turn + 110},${start} ${turn + 118},${yOut} ${turn + 259},${yOut} H940`;
    return { bend, major: index % 5 === 0, y: yOut, x: 454 + index * 13 };
  });
  return (
    <svg viewBox="0 0 920 368" className={`signal ${className}`} aria-hidden="true" focusable="false">
      {paths.map(({ bend, major }, index) => <path key={index} d={bend} pathLength="1" className={major ? "signal-line signal-line--accent" : "signal-line"} />)}
      {paths.filter(({ major }) => major).map(({ x, y }, index) => (
        <rect key={index} className="signal-marker" x={x} y={y - 2.5} width={index % 2 ? 11 : 23} height="5" rx="2.5" />
      ))}
    </svg>
  );
}
