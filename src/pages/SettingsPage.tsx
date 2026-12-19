import { useState, type ReactNode } from 'react'
import { Check, Download, FlaskConical, KeyRound, Laptop, LogOut, Moon, Smartphone, Sun, Trash2 } from 'lucide-react'
import { Page } from '../components/layout/AppShell'
import { Badge, Button, Card, cx, Field, PageHeader, PreviewNote, Segmented, Switch, useFlash } from '../components/ui/primitives'
import { usePreview } from '../state/PreviewState'
import { notificationPrefs, passkeys, profile, sessions } from '../data/account'
import { fmt } from '../lib/dates'
import * as sampleData from '../data/exportable'

function Section({ title, description, children }: { title: string; description?: string; children: ReactNode }) {
  return (
    <section className="grid gap-4 border-t border-line py-7 first:border-t-0 first:pt-0 md:grid-cols-[220px_1fr]">
      <div>
        <h2 className="text-[14px] font-semibold">{title}</h2>
        {description && <p className="mt-1 text-[12.5px] text-muted">{description}</p>}
      </div>
      <div className="min-w-0">{children}</div>
    </section>
  )
}

function Row({ label, hint, children }: { label: string; hint?: string; children: ReactNode }) {
  return (
    <div className="flex items-center gap-4 px-4 py-3">
      <div className="min-w-0 flex-1">
        <p className="text-[13px]">{label}</p>
        {hint && <p className="text-[12px] text-faint">{hint}</p>}
      </div>
      {children}
    </div>
  )
}

const when = (iso: string) => `${fmt.monthDay(iso)}, ${fmt.time(iso)}`

export default function SettingsPage() {
  const p = usePreview()
  const [notif, setNotif] = useState(notificationPrefs)
  const [exported, flashExport] = useFlash()
  const [savedName, flashName] = useFlash()

  /** Downloads the bundled sample data as JSON. Local only, nothing uploads. */
  const exportJson = () => {
    const blob = new Blob([JSON.stringify(sampleData, null, 2)], { type: 'application/json' })
    const url = URL.createObjectURL(blob)
    const a = document.createElement('a')
    a.href = url
    a.download = 'home-dashboard-sample-data.json'
    a.click()
    URL.revokeObjectURL(url)
    flashExport()
  }

  return (
    <Page>
      <PageHeader title="Settings" subtitle="How the site behaves for you." actions={<PreviewNote />} />
      <Card className="p-5 md:p-7">
        <Section title="Profile">
          <div className="flex flex-wrap items-center gap-4">
            <span className="inline-flex size-16 items-center justify-center rounded-full border border-dashed border-line-strong bg-raised text-[18px] font-semibold text-muted">
              {profile.initials}
            </span>
            <div className="flex gap-2">
              <Button size="sm" disabled title="Uploads come later">Upload photo</Button>
              <Button size="sm" variant="ghost" disabled>Remove</Button>
            </div>
          </div>
          <div className="mt-5 flex max-w-sm items-end gap-2">
            <Field label="Display name">
              <input className="field" value={p.displayName} onChange={(e) => p.setDisplayName(e.target.value)} />
            </Field>
            <Button onClick={flashName} icon={savedName ? Check : undefined}>{savedName ? 'Updated' : 'Update'}</Button>
          </div>
        </Section>

        <Section title="Appearance" description="Blacked-out dark is the default. Light is a preview.">
          <div className="space-y-5">
            <div className="grid max-w-md grid-cols-2 gap-3">
              {(
                [
                  ['dark', 'Blacked out', Moon],
                  ['light', 'Light (preview)', Sun],
                ] as const
              ).map(([v, label, Icon]) => (
                <button
                  key={v}
                  onClick={() => p.setTheme(v)}
                  aria-pressed={p.theme === v}
                  className={cx('overflow-hidden rounded-card border text-left transition-colors', p.theme === v ? 'border-accent ring-1 ring-accent' : 'border-line hover:border-line-strong')}
                >
                  <div className={cx('flex h-20 gap-1.5 p-2.5', v === 'dark' ? 'bg-black' : 'bg-[#f6f6f5]')}>
                    <div className={cx('w-6 rounded', v === 'dark' ? 'bg-[#0a0a0a] ring-1 ring-[#1f1f1f]' : 'bg-white ring-1 ring-[#e7e7e5]')} />
                    <div className="flex flex-1 flex-col gap-1.5">
                      <div className={cx('h-2.5 w-2/3 rounded-sm', v === 'dark' ? 'bg-[#1f1f1f]' : 'bg-[#e7e7e5]')} />
                      <div className={cx('flex-1 rounded', v === 'dark' ? 'bg-[#0a0a0a] ring-1 ring-[#1f1f1f]' : 'bg-white ring-1 ring-[#e7e7e5]')} />
                    </div>
                  </div>
                  <div className="flex items-center gap-2 px-3 py-2 text-[12.5px]">
                    <Icon className="size-3.5 text-muted" /> {label}
                  </div>
                </button>
              ))}
            </div>
            <div className="flex flex-wrap items-center gap-x-8 gap-y-4">
              <div>
                <p className="mb-2 text-[12px] font-medium text-muted">Density</p>
                <Segmented label="Density" value={p.density} onChange={p.setDensity} options={[{ value: 'comfortable', label: 'Comfortable' }, { value: 'compact', label: 'Compact' }]} />
              </div>
              <div>
                <p className="mb-2 text-[12px] font-medium text-muted">Week starts on</p>
                <Segmented label="Week start" value={p.weekStart} onChange={p.setWeekStart} options={[{ value: 'sunday', label: 'Sunday' }, { value: 'monday', label: 'Monday' }]} />
              </div>
            </div>
            <div className="flex max-w-md items-center gap-3 rounded-inner border border-line px-3 py-2.5">
              <FlaskConical className="size-4 text-muted" />
              <span className="flex-1">
                <span className="block text-[13px]">Preview a test day on Home</span>
                <span className="block text-[11.5px] text-faint">Off shows a normal day, with no test strip.</span>
              </span>
              <Switch checked={p.testDay} onChange={p.setTestDay} label="Test day preview" />
            </div>
          </div>
        </Section>

        <Section title="Notifications" description="Nothing sends yet. These are the switches you’ll have.">
          <div className="divide-y divide-line rounded-card border border-line">
            {notif.map((n, i) => (
              <Row key={n.key} label={n.label} hint={n.description}>
                <Switch checked={n.enabled} onChange={(v) => setNotif(notif.map((x, j) => (j === i ? { ...x, enabled: v } : x)))} label={n.label} />
              </Row>
            ))}
          </div>
        </Section>

        <Section title="Account & security" description="Sample data. Sign-in comes with the logic pass.">
          <div className="space-y-5">
            <div>
              <div className="mb-2 flex items-center">
                <p className="text-[12px] font-medium text-muted">Passkeys</p>
                <Button size="sm" variant="ghost" className="ml-auto" icon={KeyRound} disabled>Add passkey</Button>
              </div>
              <div className="divide-y divide-line rounded-card border border-line">
                {passkeys.map((k) => (
                  <Row key={k.id} label={k.name} hint={`Added ${fmt.monthDayYear(k.createdAt)} · used ${when(k.lastUsed)}`}>
                    <button className="inline-flex size-8 items-center justify-center rounded-inner text-faint hover:bg-hover hover:text-danger" aria-label={`Remove ${k.name}`} disabled>
                      <Trash2 className="size-4" />
                    </button>
                  </Row>
                ))}
              </div>
            </div>
            <div>
              <p className="mb-2 text-[12px] font-medium text-muted">Sessions</p>
              <div className="divide-y divide-line rounded-card border border-line">
                {sessions.map((s) => (
                  <div key={s.id} className="flex items-center gap-3 px-4 py-3">
                    {s.device.includes('iPhone') ? <Smartphone className="size-4 text-muted" /> : <Laptop className="size-4 text-muted" />}
                    <span className="min-w-0 flex-1">
                      <span className="flex items-center gap-2 text-[13px]">{s.device} {s.current && <Badge tone="success">This device</Badge>}</span>
                      <span className="block text-[12px] text-faint">{s.location} · {when(s.lastActive)}</span>
                    </span>
                    {!s.current && <Button size="sm" variant="ghost" icon={LogOut} disabled>Sign out</Button>}
                  </div>
                ))}
              </div>
            </div>
          </div>
        </Section>

        <Section title="Data" description="Your data, as a file.">
          <div className="flex flex-wrap items-center gap-3">
            <Button icon={exported ? Check : Download} onClick={exportJson}>{exported ? 'Downloaded' : 'Export sample data (JSON)'}</Button>
            <p className="text-[12px] text-faint">Downloads the bundled sample data. Nothing leaves this device.</p>
          </div>
        </Section>
      </Card>
    </Page>
  )
}
