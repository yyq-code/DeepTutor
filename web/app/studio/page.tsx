import Link from "next/link";
import PriceExperiment from "./PriceExperiment";

const topics = [
  { title: "折扣换算", formula: "× 0.8", description: "从折扣标签，算出你实际要付的钱。", question: "一本书原价 50 元，打八折要付多少？", solution: "付 40 元。八折是支付原价的 80%，50 × 0.8 = 40。", tone: "mint" },
  { title: "连续涨跌", formula: "± 20%", description: "追踪两次变化，找到每一步的基数。", question: "200 元先涨 10%，再降 10%，结果是多少？", solution: "198 元。第一次增加 20 元，第二次却从 220 元中减去 22 元。", tone: "peach" },
  { title: "反推原价", formula: "÷ 0.75", description: "已知折后价格，用除法还原原价。", question: "七五折后是 60 元，标签上的原价是多少？", solution: "80 元。把原价记为 x，0.75 × x = 60，所以 x = 60 ÷ 0.75。", tone: "lilac" },
];

export default function Studio() {
  return <main className="studio-page" lang="zh-CN">
    <nav className="studio-nav"><Link href="/studio">问鹿 Wenluma</Link><div className="studio-links"><Link href="/studio/lab">教材实验室</Link><Link href="/login">登录</Link></div></nav>
    <section className="studio-hero">
      <div><p className="studio-kicker">问鹿学习工作室</p>
        <h1>把课本里的问题，<br />动手做一遍。</h1>
        <p>拖动滑块看价格怎样变化，或把两个三角形拼成一个长方形。在问鹿，你可以先做实验，再通过练习检验自己的理解。</p>
        <Link className="studio-cta" href="/studio/lab">进入教材实验室</Link>
      </div>
      <PriceExperiment />
    </section>
    <section className="studio-syllabus"><h2>学习工具</h2><div>
      <section><h3>教材实验室</h3><p>从图形拼合到公式推导，逐步探索三角形面积。</p><Link className="studio-review-link" href="/studio/lab">打开动态教材</Link></section>
      <section><h3>DeepTutor 学习导师</h3><p>进入对话工作台，围绕学习材料提问。当前试点尚未连接 AI 模型。</p><Link className="studio-review-link" href="/chat">打开导师工作台</Link></section>
    </div></section>
    <section id="lessons" className="studio-syllabus">
      <h2>三个知识点，逐个练习</h2>
      <div>{topics.map(topic => <section className="topic-card" key={topic.title}>
        <div className={"topic-art " + topic.tone} aria-hidden="true"><span>{topic.formula}</span></div>
        <div className="topic-body"><h3>{topic.title}</h3><p>{topic.description}</p>
          <details><summary>看一道例题</summary><p>{topic.question}</p>
            <details><summary>查看解法</summary><p>{topic.solution}</p></details>
          </details>
        </div>
      </section>)}</div>
      <Link className="studio-cta mt-5" href="/register">注册并开始练习</Link>
    </section>
  </main>;
}
