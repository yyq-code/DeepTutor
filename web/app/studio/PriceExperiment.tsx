"use client";

import { useState } from "react";

export default function PriceExperiment() {
  const [rate, setRate] = useState(20);
  const peak = 100 + rate;
  const final = Math.round(peak * (100 - rate)) / 100;
  const prices = [["原价", 100], ["涨价后", peak], ["降价后", final]] as const;

  return <figure className="studio-figure">
    <figcaption>先涨再降，还能回到原价吗？</figcaption>
    <div className="studio-bars">{prices.map(([label, price]) =>
      <div key={label}><strong style={{ height: price * 1.1 }}>{price}</strong><span>{label}</span></div>
    )}</div>
    <label className="experiment-label" htmlFor="rate">调节涨跌幅度 <output htmlFor="rate">{rate}%</output></label>
    <input id="rate" type="range" min="0" max="50" step="5" value={rate} onChange={e => setRate(Number(e.target.value))} />
    <p className="experiment-result">100 元先涨 {rate}%，再从 {peak} 元降 {rate}%，最终是 <strong>{final} 元</strong>。</p>
  </figure>;
}
