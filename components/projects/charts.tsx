'use client'

import { Bar, BarChart, CartesianGrid, Cell, LabelList, ResponsiveContainer, XAxis, YAxis } from 'recharts'
import { useLocale } from '@/components/providers/locale-provider'
import { dogBreedResults, sentimentResult, ui } from '@/content/site'

const axisTick = { style: { fill: 'var(--muted-foreground)', fontSize: 11, fontFamily: 'var(--font-geist-mono)' } }

function ChartFrame({ title, children, note }: { title: string; children: React.ReactNode; note?: string }) {
  const { t } = useLocale()
  return (
    <figure className="border border-border bg-card p-5 md:p-6">
      <div className="flex flex-wrap items-center justify-between gap-2">
        <figcaption className="text-sm font-medium text-foreground">{title}</figcaption>
        <span className="inline-flex items-center gap-1.5 border border-primary/40 px-2 py-1 font-mono text-[10px] uppercase tracking-wider text-primary">
          <span className="size-1.5 bg-primary" aria-hidden="true" />
          {t(ui.reported)}
        </span>
      </div>
      {children}
      {note && <p className="mt-3 text-xs leading-relaxed text-muted-foreground">{note}</p>}
    </figure>
  )
}

export function SentimentChart() {
  const { t } = useLocale()
  const data = [
    { name: 'SentimentScope', value: sentimentResult, highlight: true },
    { name: t({ en: 'Chance (binary)', ja: 'ランダム（二値）' }), value: 50, highlight: false },
  ]
  return (
    <ChartFrame
      title={t({ en: 'Validation accuracy (%)', ja: '検証データ正解率（%）' })}
      note={t({
        en: 'The 50% reference marks random guessing on a balanced two-class task — it is context, not a competing model.',
        ja: '50%は均衡な二値分類でのランダム推測の目安であり、比較対象のモデルではありません。',
      })}
    >
      <div className="mt-4 h-40" role="img" aria-label={`SentimentScope reported validation accuracy ${sentimentResult}%, compared with a 50% chance reference.`}>
        <ResponsiveContainer width="100%" height="100%">
          <BarChart data={data} layout="vertical" margin={{ top: 4, right: 48, bottom: 0, left: 0 }} barCategoryGap={14}>
            <CartesianGrid horizontal={false} style={{ stroke: 'var(--border)' }} />
            <XAxis type="number" domain={[0, 100]} ticks={[0, 25, 50, 75, 100]} tick={axisTick} axisLine={false} tickLine={false} />
            <YAxis type="category" dataKey="name" width={112} tick={axisTick} axisLine={false} tickLine={false} />
            <Bar dataKey="value" isAnimationActive={false}>
              {data.map((d) => (
                <Cell key={d.name} style={{ fill: d.highlight ? 'var(--primary)' : 'var(--line)' }} />
              ))}
              <LabelList dataKey="value" position="right" formatter={(v) => `${v}%`} style={{ fill: 'var(--foreground)', fontSize: 12, fontFamily: 'var(--font-geist-mono)' }} />
            </Bar>
          </BarChart>
        </ResponsiveContainer>
      </div>
    </ChartFrame>
  )
}

export function DogBreedChart() {
  const { t } = useLocale()
  return (
    <ChartFrame
      title={t({ en: 'Breed classification accuracy by architecture (%)', ja: 'アーキテクチャ別 犬種分類正解率（%）' })}
      note={t({ en: 'Pretrained models evaluated on the project image set.', ja: '学習済みモデルをプロジェクトの画像セットで評価。' })}
    >
      <div
        className="mt-4 h-64"
        role="img"
        aria-label={`Reported accuracy: ${dogBreedResults.map((d) => `${d.model} ${d.accuracy}%`).join(', ')}.`}
      >
        <ResponsiveContainer width="100%" height="100%">
          <BarChart data={dogBreedResults} margin={{ top: 24, right: 8, bottom: 0, left: -16 }} barCategoryGap="28%">
            <CartesianGrid vertical={false} style={{ stroke: 'var(--border)' }} />
            <XAxis dataKey="model" tick={axisTick} axisLine={false} tickLine={false} />
            <YAxis domain={[0, 100]} ticks={[0, 25, 50, 75, 100]} tick={axisTick} axisLine={false} tickLine={false} />
            <Bar dataKey="accuracy" isAnimationActive={false}>
              {dogBreedResults.map((d, i) => (
                <Cell key={d.model} style={{ fill: i === 0 ? 'var(--primary)' : 'var(--line)' }} />
              ))}
              <LabelList dataKey="accuracy" position="top" formatter={(v) => `${v}%`} style={{ fill: 'var(--foreground)', fontSize: 12, fontFamily: 'var(--font-geist-mono)' }} />
            </Bar>
          </BarChart>
        </ResponsiveContainer>
      </div>
    </ChartFrame>
  )
}
