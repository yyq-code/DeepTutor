export default function AuthLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <div className="studio-auth grid min-h-dvh items-stretch bg-[var(--background)] lg:grid-cols-[minmax(20rem,0.8fr)_1fr]">
      <aside className="hidden lg:flex flex-col justify-between bg-[#123c36] text-[#ecf6eb] px-12 py-14">
        <span className="text-2xl font-semibold tracking-tight">问鹿 Wenluma</span>
        <div lang="zh-CN" className="my-12 max-w-md">
          <p className="mb-4 text-sm text-[#afcebf]">数学 · 百分数</p>
          <h2 className="text-4xl leading-snug font-semibold">先涨 20%，再降 20%，会回到原价吗？</h2>
          <div className="mt-9 flex h-32 items-end gap-4" aria-hidden="true">
            {[100, 120, 96].map((value) => <div key={value} style={{ height: value }} className="flex flex-1 items-start justify-center rounded-t-md bg-[#bce1be] pt-3 text-lg font-semibold text-[#123c36]">{value}</div>)}
          </div>
          <p className="mt-4 text-base leading-relaxed">留意每一步的基数。第二次变化，是从 120 开始的。</p>
        </div>
        <span aria-hidden="true" />
      </aside>
      <main className="flex min-w-0 items-center justify-center px-5 py-8">{children}</main>
    </div>
  );
}
