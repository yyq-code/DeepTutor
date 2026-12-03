"use client";

import Link from "next/link";
import { useState } from "react";
import Mermaid from "@/components/Mermaid";
import RichInlineMarkdown from "@/components/common/RichInlineMarkdown";

const reasoning = 'flowchart TD\n A["两个全等的直角三角形"] --> B["合成一个长方形"]\n B --> C["长方形面积 = 底 × 高"]\n C --> D["每个三角形各占一半"]';

export default function TextbookLab() {
  const [base, setBase] = useState(6);
  const [height, setHeight] = useState(4);
  const [joined, setJoined] = useState(false);
  const [showMap, setShowMap] = useState(false);
  const area = base * height / 2;
  return <main className="studio-page" lang="zh-CN">
    <nav className="studio-nav"><Link href="/studio">问鹿 Wenluma</Link><Link href="/studio">课程首页</Link></nav>
    <article className="studio-lesson studio-lab">
      <p className="studio-kicker">教材实验室 / 平面几何</p><h1>三角形面积，为什么要除以二？</h1>
      <p>取两个全等的直角三角形，沿斜边拼合。改变底和高，看一看它们的面积关系会不会变。</p>
      <div className="studio-lab-panels"><section className="studio-question">
        <h2>拼一拼</h2>
        <div className="geometry-grid" role="img" aria-label={`底 ${base}，高 ${height}，${joined ? "两个三角形拼成了长方形" : "一个直角三角形"}`}>
          <div className="geometry-shape" style={{width:`calc(var(--geometry-unit) * ${base})`,aspectRatio:`${base} / ${height}`}}>
            <span className="geometry-first" /><span className={joined ? "geometry-copy joined" : "geometry-copy"} />
          </div>
        </div>
        <div className="geometry-controls">
          <label>底 {base} cm<input type="range" min="2" max="10" value={base} onChange={e=>setBase(Number(e.target.value))} /></label>
          <label>高 {height} cm<input type="range" min="2" max="8" value={height} onChange={e=>setHeight(Number(e.target.value))} /></label>
        </div>
        <button className="studio-cta" aria-pressed={joined} onClick={()=>setJoined(!joined)}>{joined ? "移开第二个三角形" : "拼上第二个三角形"}</button>
        <p className="mt-4" role="status">{joined ? `拼成的长方形面积为 ${base * height} cm²，每个三角形各占 ${area} cm²。` : `绿色三角形的面积是 ${area} cm²。`}</p>
      </section>
      <section className="studio-question"><h2>从图形读出公式</h2>
        <RichInlineMarkdown content={`$S = \\frac{b h}{2} = \\frac{${base} \\times ${height}}{2} = ${area}\\,\\mathrm{cm}^2$`} />
        <p className="mt-3">对于一般三角形，把一个全等副本旋转半周也能拼成平行四边形。这里的高始终是底边到对面顶点的垂直距离。</p>
        <button className="studio-review-link" aria-expanded={showMap} onClick={()=>setShowMap(!showMap)}>{showMap ? "收起推导图" : "展开推导图"}</button>
        {showMap && <Mermaid chart={reasoning} />}
      </section></div>
    </article>
  </main>;
}
