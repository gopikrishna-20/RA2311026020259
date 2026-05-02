import { useEffect, useRef, useState } from 'react';
import Typography from '@mui/material/Typography';

const DURATION_MS = 650;

export default function AnimatedCounter({ value, variant = 'h4', sx }) {
  const target = Number(value) || 0;
  const [display, setDisplay] = useState(target);
  const fromRef = useRef(target);

  useEffect(() => {
    const from = fromRef.current;
    const to = target;
    let raf;
    const started = performance.now();

    const tick = (now) => {
      const t = Math.min(1, (now - started) / DURATION_MS);
      const eased = 1 - (1 - t) ** 3;
      setDisplay(Math.round(from + (to - from) * eased));
      if (t < 1) raf = requestAnimationFrame(tick);
      else fromRef.current = to;
    };

    raf = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(raf);
  }, [target]);

  return (
    <Typography variant={variant} sx={{ fontWeight: 700, fontFeatureSettings: '"tnum"', ...sx }}>
      {display}
    </Typography>
  );
}
