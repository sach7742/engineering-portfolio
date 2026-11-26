'use client'

import Image from 'next/image'
import { useState } from 'react'
import { ArrowUpRight, Award, FileImage } from 'lucide-react'
import { useLocale } from '@/components/providers/locale-provider'
import { MediaPlaceholder, Modal, Reveal, SectionHeader } from '@/components/site/primitives'
import { credentials, profile, sections, ui, type Credential } from '@/content/site'

function CredentialCard({ c, onView }: { c: Credential; onView: (c: Credential) => void }) {
  const { t } = useLocale()
  return (
    <li className="flex flex-col border-b border-r border-border bg-background">
      {c.hasCertificate && (
        <button type="button" onClick={() => onView(c)} className="group block border-b border-border text-left" aria-label={`${t(ui.viewCertificate)} — ${t(c.title)}`}>
          {c.certificateImage ? (
            <Image src={c.certificateImage} alt="" width={800} height={566} className="aspect-[1.414/1] w-full object-contain" />
          ) : (
            <MediaPlaceholder label={t(ui.originalCert)} className="aspect-[1.414/1] w-full border-0">
              <FileImage className="size-4 text-muted-foreground" aria-hidden="true" />
            </MediaPlaceholder>
          )}
        </button>
      )}
      <div className="flex flex-1 flex-col gap-3 p-6">
        {!c.hasCertificate && (
          <span className="inline-flex size-9 items-center justify-center border border-primary text-primary">
            <Award className="size-4" aria-hidden="true" />
          </span>
        )}
        <p className="text-base font-medium leading-snug text-foreground">{t(c.title)}</p>
        <p className="text-sm text-muted-foreground">{t(c.issuer)}</p>
        <p className="font-mono text-[11px] text-muted-foreground">{t(c.date)}</p>
        {c.detail && <p className="text-sm leading-relaxed text-muted-foreground">{t(c.detail)}</p>}
        <div className="mt-auto flex flex-wrap gap-2 pt-3">
          {c.verifyUrl && (
            <a
              href={c.verifyUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex h-9 items-center gap-1.5 border border-border px-3 text-xs text-foreground transition-colors hover:border-primary hover:text-primary"
            >
              {t(ui.verify)}
              <ArrowUpRight className="size-3.5" aria-hidden="true" />
            </a>
          )}
          
        </div>
      </div>
    </li>
  )
}

export function Credentials() {
  const { t } = useLocale()
  const [viewing, setViewing] = useState<Credential | null>(null)
  const scholarships = credentials.filter((c) => c.kind === 'scholarship')
  const certificates = credentials.filter((c) => c.kind === 'certificate').map((c) => ({ ...c, certificateImage: ['gci', 'udacity', 'ibm'].includes(c.id) ? `/media/certificate-${c.id}.webp` : c.certificateImage }))

  return (
    <section id="credentials" aria-labelledby="credentials-title" className="scroll-mt-16 bg-secondary/40 py-16 md:py-24">
      <div className="mx-auto max-w-[90rem] px-5 md:px-8">
        <SectionHeader id="credentials-title" {...sections.credentials} />

        <div className="mt-10 grid gap-8 lg:grid-cols-12">
          <Reveal className="lg:col-span-4">
            <p className="label-mono text-muted-foreground">{t(ui.scholarships)}</p>
            <ul className="mt-5 grid border-l border-t border-border">
              {scholarships.map((c) => (
                <CredentialCard key={c.id} c={c} onView={setViewing} />
              ))}
            </ul>
            <p className="label-mono mt-12 text-muted-foreground">{t(ui.languages)}</p>
            <dl className="mt-5 grid grid-cols-2 border-l border-t border-border">
              {profile.languages.map((l) => (
                <div key={l.value} className="border-b border-r border-border bg-background p-6">
                  <dt className="text-sm text-muted-foreground">{t(l.label)}</dt>
                  <dd className="display-tight mt-2 font-mono text-2xl text-foreground">{l.value}</dd>
                </div>
              ))}
            </dl>
          </Reveal>
          <Reveal className="lg:col-span-8" delay={0.05}>
            <p className="label-mono text-muted-foreground">{t(ui.certificates)}</p>
            <ul className="mt-5 grid border-l border-t border-border sm:grid-cols-2">
              {certificates.map((c) => (
                <CredentialCard key={c.id} c={c} onView={setViewing} />
              ))}
            </ul>
          </Reveal>
        </div>
      </div>

      <Modal open={viewing !== null} onClose={() => setViewing(null)} label={viewing ? t(viewing.title) : ''} className="w-[min(92vw,56rem)]">
        {viewing && (
          <div>
            {viewing.certificateImage ? (
              <Image src={viewing.certificateImage} alt={t(viewing.title)} width={1600} height={1131} className="max-h-[72vh] w-full object-contain" />
            ) : (
              <MediaPlaceholder label={t(ui.originalCert)} meta={t(viewing.title)} className="aspect-[1.414/1] w-full border-0" />
            )}
            <div className="flex flex-wrap items-center justify-between gap-3 border-t border-border p-5">
              <div>
                <p className="text-sm font-medium text-foreground">{t(viewing.title)}</p>
                <p className="text-xs text-muted-foreground">{t(viewing.issuer)} · {t(viewing.date)}</p>
              </div>
              {viewing.verifyUrl && (
                <a href={viewing.verifyUrl} target="_blank" rel="noopener noreferrer" className="inline-flex h-9 items-center gap-1.5 bg-foreground px-3 text-xs text-background hover:bg-primary">
                  {t(ui.verify)} <ArrowUpRight className="size-3.5" aria-hidden="true" />
                </a>
              )}
            </div>
          </div>
        )}
      </Modal>
    </section>
  )
}
