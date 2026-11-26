'use client'
import { useState } from 'react'
import { useLocale } from '@/components/providers/locale-provider'
import { projects } from '@/content/site'
import { technical } from '@/content/technical'

export function TechnicalDetails({ slug }: {slug: string}) {
  const {t} = useLocale()
  const [active,setActive] = useState(0)
  const data = technical[slug]
  const project = projects.find(p=>p.slug===slug)
  if (!data || !project) return null
  const step = data.steps[active % data.steps.length]
  return <section className="mt-12 space-y-8" aria-label={t({en:'Technical deep dive',ja:'技術詳細'})}>
    <div className="border-t border-border pt-6"><p className="label-mono text-primary">TECHNICAL NOTES / {project.number}</p><h2 className="mt-3 text-3xl font-medium">{t({en:'Inside the implementation',ja:'実装の仕組み'})}</h2></div>
    <div className="border border-border bg-card p-5 md:p-8">
      <p className="text-sm text-muted-foreground">{t({en:'Explore the pipeline stage by stage. Conceptual walkthrough, not live inference.',ja:'処理工程を順に確認できます。概念説明であり、実際の推論ではありません。'})}</p>
      <div className="mt-5 grid grid-cols-2 gap-2 md:grid-cols-3">{data.steps.map((s,i)=><button key={i} type="button" aria-pressed={i===active} onClick={()=>setActive(i)} className={`border p-3 text-left text-sm ${i===active?'border-primary bg-primary-soft text-primary':'border-border hover:border-primary'}`}><span className="block font-mono text-xs opacity-70">0{i+1}</span>{t(s.title)}</button>)}</div>
      <div className="mt-5 border-l-2 border-primary pl-4"><h3 className="font-medium">{t(step.title)}</h3><p className="mt-2 leading-relaxed text-muted-foreground">{t(step.detail)}</p></div>
    </div>
    <div className="grid gap-4 sm:grid-cols-3">{data.facts.map((f,i)=><div key={i} className="border border-border bg-card p-5"><p className="text-xs text-muted-foreground">{t(f.label)}</p><p className="mt-2 break-words font-mono text-2xl text-primary">{f.value}</p></div>)}</div>
    <div className="border border-border bg-card p-5 md:p-8"><h3 className="font-medium">{t(data.tableTitle)}</h3><div className="mt-4 overflow-x-auto"><table className="w-full text-left text-sm"><thead><tr>{data.headers.map((h,i)=><th key={i} className="border-b border-border p-3 font-medium">{t(h)}</th>)}</tr></thead><tbody>{data.rows.map((r,i)=><tr key={i}>{r.map((c,j)=><td key={j} className="border-b border-border p-3 font-mono">{typeof c==='string'?c:t(c)}</td>)}</tr>)}</tbody></table></div><p className="mt-3 text-xs text-muted-foreground">{t(data.note)}</p></div>
    <div className="grid gap-4 md:grid-cols-2"><div className="border border-border p-5"><h3 className="font-medium">{t({en:'Implementation files',ja:'実装ファイル'})}</h3><div className="mt-3 space-y-3">{data.files.map(f=><a key={f} className="block break-all font-mono text-sm text-primary underline underline-offset-4" href={`${project.repo}/blob/main/${f}`} target="_blank" rel="noopener noreferrer">{f} ↗</a>)}</div></div><div className="border border-border p-5"><h3 className="font-medium">{t({en:'Next experiments',ja:'今後の検証案'})}</h3><p className="mt-3 leading-relaxed text-muted-foreground">{t(data.future)}</p></div></div>
    <a href={`${project.repo}#readme`} target="_blank" rel="noopener noreferrer" className="text-sm text-primary underline underline-offset-4">{t({en:'Source: repository documentation (reported results)',ja:'出典：リポジトリのREADME（報告値）'})} ↗</a>
  </section>
}
