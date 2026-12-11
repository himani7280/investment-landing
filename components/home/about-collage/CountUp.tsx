"use client";

import { animate, useInView, useReducedMotion } from "framer-motion";
import { useEffect, useRef, useState } from "react";

const COUNT_DURATION_SECONDS = 2;

type CountUpProps = { value: string };

/** Splits "30+" into prefix "", number 30 and suffix "+". */
const parseValue = (value: string) => {
  const match = value.match(/^(\D*)(\d+(?:\.\d+)?)(.*)$/);
  if (!match) return null;
  const [, prefix, digits, suffix] = match;
  const decimals = digits.includes(".") ? digits.split(".")[1].length : 0;
  return { prefix, target: Number(digits), decimals, suffix };
};

/** Counts from 0 up to the number in `value` once it scrolls into view. */
export const CountUp = ({ value }: CountUpProps) => {
  const ref = useRef<HTMLSpanElement>(null);
  const isInView = useInView(ref, { once: true, amount: 0.6 });
  const prefersReducedMotion = useReducedMotion();
  const parsed = parseValue(value);
  const [current, setCurrent] = useState(0);

  useEffect(() => {
    if (!parsed || !isInView || prefersReducedMotion) return;
    const controls = animate(0, parsed.target, {
      duration: COUNT_DURATION_SECONDS,
      ease: "easeOut",
      onUpdate: setCurrent,
    });
    return () => controls.stop();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [isInView, prefersReducedMotion, value]);

  if (!parsed) return <span ref={ref}>{value}</span>;

  const shown = prefersReducedMotion ? parsed.target : current;

  return (
    <span ref={ref} aria-label={value} style={{ fontVariantNumeric: "tabular-nums" }}>
      <span aria-hidden="true">
        {parsed.prefix}
        {shown.toFixed(parsed.decimals)}
        {parsed.suffix}
      </span>
    </span>
  );
};
