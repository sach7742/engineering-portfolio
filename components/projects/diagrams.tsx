'use client'

import { Fragment } from 'react'
import { ArrowDown, ArrowRight } from 'lucide-react'
import { useLocale } from '@/components/providers/locale-provider'
import { ui, type L } from '@/content/site'
import { cn } from '@/lib/utils'

type Step = { code: string; label: L; sub?: string; emphasis?: boolean }

function Node({ step, className }: { step: Step; className?: string }) {
  const { t } = useLocale()
  return (
    <div
      className={cn(
        'relative flex min-w-0 flex-1 flex-col justify-between gap-3 border p-4',
        step.emphasis ? 'border-primary/60 bg-primary-soft' : 'border-border bg-background',
        className,
      )}
    >
      <span className={cn('font-mono text-[10px]', step.emphasis ? 'text-primary' : 'text-muted-foreground')}>{step.code}</span>
      <span>
        <span className="block text-sm font-medium leading-snug text-foreground">{t(step.label)}</span>
        {step.sub && <span className="mt-1 block font-mono text-[11px] text-muted-foreground">{step.sub}</span>}
      </span>
    </div>
  )
}

function Connector() {
  return (
    <div className="flex items-center justify-center text-line" aria-hidden="true">
      <ArrowRight className="hidden size-4 md:block" />
      <ArrowDown className="size-4 md:hidden" />
    </div>
  )
}

function Pipeline({ steps }: { steps: Step[] }) {
  return (
    <ol className="flex flex-col gap-2 md:flex-row md:items-stretch">
      {steps.map((s, i) => (
        <Fragment key={s.code}>
          {i > 0 && <Connector />}
          <li className="flex min-w-0 flex-1">
            <Node step={s} />
          </li>
        </Fragment>
      ))}
    </ol>
  )
}

function DiagramFrame({ fig, children, caption }: { fig: string; children: React.ReactNode; caption?: string }) {
  const { t } = useLocale()
  return (
    <figure className="blueprint-grid border border-border bg-secondary/60 p-4 md:p-6">
      <div className="mb-4 flex items-center justify-between gap-4">
        <span className="label-mono text-muted-foreground">{fig}</span>
        <span className="label-mono text-muted-foreground">{t(ui.architecture)}</span>
      </div>
      {children}
      {caption && <figcaption className="mt-4 text-xs leading-relaxed text-muted-foreground">{caption}</figcaption>}
    </figure>
  )
}

export function SentimentDiagram() {
  return (
    <DiagramFrame fig="Fig. P-01">
      <Pipeline
        steps={[
          { code: 'IN', label: { en: 'IMDB review text', ja: 'IMDBレビュー本文' } },
          { code: 'TOK', label: { en: 'Tokenization', ja: 'トークン化' }, sub: 'Hugging Face tokenizer' },
          { code: 'EMB', label: { en: 'Token embeddings', ja: 'トークン埋め込み' }, sub: 'PyTorch' },
          { code: 'TRF', label: { en: 'Transformer blocks', ja: 'Transformerブロック' }, sub: 'self-attention', emphasis: true },
          { code: 'CLS', label: { en: 'Classification head', ja: '分類層' } },
          { code: 'OUT', label: { en: 'Positive / Negative', ja: '肯定 / 否定' } },
        ]}
      />
    </DiagramFrame>
  )
}

export function RagDiagram() {
  const { t } = useLocale()
  const indexing: Step[] = [
    { code: 'A1', label: { en: 'Document ingestion', ja: 'ドキュメント取り込み' } },
    { code: 'A2', label: { en: 'Text chunking', ja: 'テキスト分割' } },
    { code: 'A3', label: { en: 'Embeddings', ja: '埋め込み生成' }, sub: 'Sentence Transformers' },
    { code: 'A4', label: { en: 'Vector index', ja: 'ベクトル保持' }, sub: 'NumPy' },
  ]
  const query: Step[] = [
    { code: 'B1', label: { en: 'User question', ja: 'ユーザーの質問' } },
    { code: 'B2', label: { en: 'Query embedding', ja: '質問の埋め込み' }, sub: 'Sentence Transformers' },
    { code: 'B3', label: { en: 'Similarity retrieval', ja: '類似度検索' }, sub: 'NumPy · top-k', emphasis: true },
    { code: 'B4', label: { en: 'Local LLM response', ja: 'ローカルLLMで回答生成' }, sub: 'Ollama · Llama 3.2', emphasis: true },
  ]
  return (
    <DiagramFrame fig="Fig. P-02">
      <div className="space-y-3">
        <p className="label-mono text-muted-foreground">{t({ en: 'A — Indexing (offline)', ja: 'A — インデックス作成（事前処理）' })}</p>
        <Pipeline steps={indexing} />
        <div className="flex items-center gap-3 py-1 md:justify-end md:pr-[12%]" aria-hidden="true">
          <span className="h-6 w-px border-l border-dashed border-primary" />
          <span className="font-mono text-[10px] text-primary">A4 → B3 · context vectors</span>
        </div>
        <p className="label-mono text-muted-foreground">{t({ en: 'B — Query (runtime)', ja: 'B — 質問応答（実行時）' })}</p>
        <Pipeline steps={query} />
      </div>
    </DiagramFrame>
  )
}

export function DogBreedDiagram() {
  const { t } = useLocale()
  const models = ['VGG16', 'ResNet18', 'AlexNet']
  return (
    <DiagramFrame fig="Fig. P-03">
      <div className="grid gap-2 md:grid-cols-[1fr_auto_1.2fr_auto_1fr] md:items-stretch">
        <Node step={{ code: 'IN', label: { en: 'Dog image', ja: '犬の画像' }, sub: 'preprocess · resize · normalize' }} />
        <Connector />
        <div className="flex flex-col gap-2 border border-dashed border-line p-2">
          <span className="px-1 font-mono text-[10px] text-muted-foreground">
            {t({ en: 'Pretrained · Torchvision · not trained from scratch', ja: '学習済み・Torchvision・ゼロから学習していません' })}
          </span>
          {models.map((m) => (
            <div key={m} className="flex items-center justify-between border border-border bg-background px-3 py-2">
              <span className="text-sm font-medium text-foreground">{m}</span>
              <span className="font-mono text-[10px] text-muted-foreground">CNN</span>
            </div>
          ))}
        </div>
        <Connector />
        <Node step={{ code: 'EVAL', label: { en: 'Breed prediction vs. label', ja: '予測犬種と正解の照合' }, sub: 'accuracy per model', emphasis: true }} />
      </div>
    </DiagramFrame>
  )
}

export function ProjectDiagram({ slug }: { slug: string }) {
  if (slug === 'sentimentscope') return <SentimentDiagram />
  if (slug === 'mini-rag-engine') return <RagDiagram />
  if (slug === 'dog-breed-classifier') return <DogBreedDiagram />
  return null
}
