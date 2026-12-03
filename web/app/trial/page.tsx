"use client";

import { useCallback, useEffect, useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { apiFetch, apiUrl } from "@/lib/api";
import { logout } from "@/lib/auth";

type Question = { prompt: string; choices: string[]; selected?: number; correct?: number; explanation?: string };
type Lesson = { completed: number; total: number; questions: Question[] };

export default function TrialLesson() {
  const router = useRouter();
  const [lesson, setLesson] = useState<Lesson | null>(null);
  const [error, setError] = useState("");
  const [busy, setBusy] = useState(false);
  const load = useCallback(async (answer?: { step: number; choice: number }) => {
    setBusy(true);
    setError("");
    try {
      const response = await apiFetch(apiUrl("/api/auth/trial"), {
        method: answer ? "POST" : "GET",
        headers: { "Content-Type": "application/json" },
        body: answer ? JSON.stringify(answer) : undefined,
        skipAuthRedirect: true, cache: "no-store",
      });
      if (response.status === 401) { router.replace("/login?next=/trial"); return; }
      if (response.status === 403) { setError("此账号没有体验课程。"); return; }
      if (!response.ok) throw new Error();
      setLesson(await response.json());
    } catch { setError("暂时无法连接课程服务，请稍后重试。"); }
    finally { setBusy(false); }
  }, [router]);
  useEffect(() => { void load(); }, [load]);
  return <main className="studio-page" lang="zh-CN">
    <nav className="studio-nav"><Link href="/studio">问鹿 Wenluma</Link><button onClick={async () => { await logout(); router.replace("/login"); }}>退出登录</button></nav>
    <article className="studio-lesson">
      <p className="studio-kicker">数学 / 体验课程</p><h1>理解百分数</h1>
      {error && <p role="alert">{error} <button onClick={() => void load()}>重试</button></p>}
      {!lesson && !error && <p role="status">正在读取学习进度…</p>}
      {lesson && <>
        <p role="status">已完成 {lesson.completed} / {lesson.total} 题</p>
        <progress value={lesson.completed} max={lesson.total} aria-label="课程进度" />
        {lesson.questions.map((q, step) => <section id={`question-${step}`} className="studio-question" key={q.prompt}>
          <h2>{q.prompt}</h2>
          {q.selected === undefined ? <div className="studio-options">{q.choices.map((choice, i) => <button key={choice} disabled={busy} onClick={() => void load({ step, choice: i })}>{choice}</button>)}</div>
          : <><p>{q.selected === q.correct ? "答对了。" : `你选择了 ${q.choices[q.selected]}，正确答案是 ${q.choices[q.correct!]}。`}</p><p>{q.explanation}</p></>}
        </section>)}
        {lesson.completed === lesson.total && <section className="studio-question"><h2>练习完成</h2>
          <p>答对 {lesson.questions.filter(q => q.correct === q.selected).length} / {lesson.total} 题。</p>
          {lesson.questions.some(q => q.correct !== q.selected) && <div className="studio-review">
            <h3>再看一遍错题</h3>
            {lesson.questions.map((q, step) => q.correct !== q.selected && <a key={q.prompt} href={`#question-${step}`}>{q.prompt}</a>)}
          </div>}
          <Link className="studio-review-link" href="/studio#lessons">回到课程例题</Link>
        </section>}
      </>}
    </article></main>;
}
