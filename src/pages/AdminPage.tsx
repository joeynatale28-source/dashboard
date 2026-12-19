import { useState } from 'react'
import { Check, Eye, EyeOff, History, LayoutGrid, Link2, Monitor, Plus, RotateCcw, School, Settings2, Star, Waves } from 'lucide-react'
import { Page } from '../components/layout/AppShell'
import { Badge, Button, Card, cx, Field, IconButton, PageHeader, PreviewNote, Segmented, Tabs } from '../components/ui/primitives'
import { BrandIcon } from '../components/ui/BrandIcon'
import { SortableList } from '../components/admin/SortableList'
import { LivePreview } from '../components/admin/LivePreview'
import { blankLink, LinkEditorModal } from '../components/links/LinkEditor'
import { usePreview } from '../state/PreviewState'
import { classes as seedClasses } from '../data/classes'
import { meets as seedMeets, results as seedResults } from '../data/swim'
import { accentSwatches, siteConfig, versionHistory } from '../data/site'
import { links as seedLinks } from '../data/links'
import { fmt } from '../lib/dates'
import { formatSwimTime } from '../lib/swim'
import type { ClassInfo, HomeSection, Link, Meet } from '../types'

type TabId = 'links' | 'sections' | 'classes' | 'swim' | 'site' | 'history'

/* --------------------------------- Links --------------------------------- */

function LinksTab() {
  const { links, setLinks } = usePreview()
  const [editing, setEditing] = useState<Link | null>(null)
  const save = (l: Link) => setLinks(links.some((x) => x.id === l.id) ? links.map((x) => (x.id === l.id ? l : x)) : [...links, l])
  const patch = (id: string, p: Partial<Link>) => setLinks(links.map((l) => (l.id === id ? { ...l, ...p } : l)))
  return (
    <div className="space-y-3">
      <div className="flex items-center gap-2">
        <p className="text-[12.5px] text-muted">Drag to reorder. Click a logo to edit it. Names edit in place.</p>
        <span className="flex-1" />
        <Button size="sm" variant="primary" icon={Plus} onClick={() => setEditing(blankLink())}>Add link</Button>
      </div>
      <SortableList
        items={links}
        onChange={setLinks}
        render={(l) => (
          <>
            <button onClick={() => setEditing(l)} className="inline-flex size-9 shrink-0 items-center justify-center rounded-inner hover:bg-hover" aria-label={`Edit ${l.title} logo`}>
              <BrandIcon icon={l.icon} scale={l.iconScale} size={18} variant="bare" />
            </button>
            <input
              value={l.title}
              onChange={(e) => patch(l.id, { title: e.target.value })}
              className="h-8 min-w-0 flex-1 rounded-[6px] bg-transparent px-1.5 text-[13px] outline-none hover:bg-hover focus:bg-raised focus:ring-1 focus:ring-accent"
              aria-label="Link name"
            />
            <span className="hidden w-14 text-[11.5px] text-faint sm:inline">{l.category}</span>
            <input
              type="range"
              min={0.7}
              max={1.3}
              step={0.05}
              value={l.iconScale}
              onChange={(e) => patch(l.id, { iconScale: Number(e.target.value) })}
              className="hidden w-20 md:block"
              aria-label={`${l.title} icon size`}
            />
            <IconButton
              icon={Star}
              label={l.favorite ? 'Unpin from Home' : 'Pin to Home'}
              onClick={() => patch(l.id, { favorite: !l.favorite })}
              className={l.favorite ? '!text-fg [&_svg]:fill-current' : ''}
            />
          </>
        )}
      />
      <LinkEditorModal link={editing} onClose={() => setEditing(null)} onSave={save} onDelete={(id) => setLinks(links.filter((l) => l.id !== id))} />
    </div>
  )
}

/* -------------------------------- Sections ------------------------------- */

function SectionsTab() {
  const { site, setSections } = usePreview()
  const cols = ['left', 'center', 'right'] as const
  const update = (col: HomeSection['column'], list: HomeSection[]) =>
    setSections(cols.flatMap((c) => (c === col ? list : site.homeSections.filter((s) => s.column === c))))
  const toggle = (id: string) => setSections(site.homeSections.map((s) => (s.id === id ? { ...s, visible: !s.visible } : s)))
  return (
    <div className="space-y-5">
      <p className="text-[12.5px] text-muted">Show, hide and reorder Home cards within each column. The phone layout keeps its fixed order: tests, today, homework, next meet, favorites, week.</p>
      <div className="grid gap-4 md:grid-cols-3">
        {cols.map((c) => (
          <div key={c}>
            <p className="mb-2 text-[11.5px] font-medium text-faint capitalize">{c} column</p>
            <SortableList
              items={site.homeSections.filter((s) => s.column === c)}
              onChange={(l) => update(c, l)}
              render={(s) => (
                <>
                  <span className={cx('min-w-0 flex-1 truncate text-[13px]', !s.visible && 'text-faint line-through')}>{s.label}</span>
                  <IconButton icon={s.visible ? Eye : EyeOff} label={s.visible ? `Hide ${s.label}` : `Show ${s.label}`} onClick={() => toggle(s.id)} />
                </>
              )}
            />
          </div>
        ))}
      </div>
      <p className="text-[11.5px] text-faint">The welcome message and test strip are always on top. The test strip only appears on test days.</p>
    </div>
  )
}

/* -------------------------------- Classes -------------------------------- */

function ClassesTab() {
  const [rows, setRows] = useState<ClassInfo[]>(seedClasses)
  const set = (id: string, p: Partial<ClassInfo>) => setRows(rows.map((r) => (r.id === id ? { ...r, ...p } : r)))
  const cell = 'h-8 w-full rounded-[6px] bg-transparent px-1.5 outline-none hover:bg-hover focus:bg-raised focus:ring-1 focus:ring-accent'
  return (
    <div className="space-y-3">
      <p className="text-[12.5px] text-muted">Full names show everywhere. Day 1 is periods 1–4, Day 2 is periods 5–8.</p>
      <div className="overflow-x-auto rounded-card border border-line">
        <table className="w-full min-w-[680px] text-[13px]">
          <thead>
            <tr className="border-b border-line text-[11px] text-faint">
              <th className="w-10 py-2 pl-3 text-left font-medium">Color</th>
              <th className="py-2 pl-1.5 text-left font-medium">Full name</th>
              <th className="py-2 pl-1.5 text-left font-medium">Teacher</th>
              <th className="w-20 py-2 pl-1.5 text-left font-medium">Room</th>
              <th className="w-24 py-2 pl-1.5 text-left font-medium">Day</th>
              <th className="w-14 py-2 pr-3 text-right font-medium">Period</th>
            </tr>
          </thead>
          <tbody>
            {rows.map((r) => (
              <tr key={r.id} className="border-b border-line/70 last:border-b-0">
                <td className="py-1 pl-3">
                  <label className="relative inline-flex size-6 cursor-pointer items-center justify-center rounded-full ring-1 ring-line-strong" style={{ background: r.color }}>
                    <input type="color" value={r.color} onChange={(e) => set(r.id, { color: e.target.value })} className="absolute inset-0 cursor-pointer opacity-0" aria-label={`${r.name} color`} />
                  </label>
                </td>
                <td className="py-1"><input className={cell} value={r.name} onChange={(e) => set(r.id, { name: e.target.value })} aria-label="Class name" /></td>
                <td className="py-1"><input className={cx(cell, 'text-muted')} value={r.teacher} onChange={(e) => set(r.id, { teacher: e.target.value })} aria-label="Teacher" /></td>
                <td className="py-1"><input className={cx(cell, 'text-muted num')} value={r.room} onChange={(e) => set(r.id, { room: e.target.value })} aria-label="Room" /></td>
                <td className="py-1">
                  <select className={cx(cell, 'text-muted')} value={r.day} onChange={(e) => set(r.id, { day: e.target.value as ClassInfo['day'] })} aria-label="Day">
                    <option>Day 1</option>
                    <option>Day 2</option>
                    <option>Daily</option>
                  </select>
                </td>
                <td className="py-1 pr-3 text-right text-faint num">{r.period ?? '—'}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  )
}

/* ---------------------------------- Swim --------------------------------- */

function SwimTab() {
  const [meets, setMeets] = useState<Meet[]>(seedMeets)
  const [results, setResults] = useState(seedResults.map((r) => ({ ...r, text: formatSwimTime(r.time, r.approximate) })))
  const [sel, setSel] = useState(seedMeets[0].id)
  const meet = meets.find((m) => m.id === sel)!
  const setMeet = (p: Partial<Meet>) => setMeets(meets.map((m) => (m.id === sel ? { ...m, ...p } : m)))
  const rs = results.filter((r) => r.meetId === sel)
  return (
    <div className="grid gap-4 md:grid-cols-[200px_1fr]">
      <ul className="space-y-0.5">
        {meets.map((m) => (
          <li key={m.id}>
            <button onClick={() => setSel(m.id)} className={cx('w-full rounded-inner px-2.5 py-2 text-left', sel === m.id ? 'bg-raised ring-1 ring-line-strong' : 'hover:bg-hover')}>
              <span className="block truncate text-[12.5px] font-medium">{m.name}</span>
              <span className="block text-[11px] text-faint">{fmt.monthDayYear(m.date)} · {m.status}</span>
            </button>
          </li>
        ))}
      </ul>
      <div className="space-y-4">
        <div className="grid gap-3 sm:grid-cols-2">
          <Field label="Meet name"><input className="field" value={meet.name} onChange={(e) => setMeet({ name: e.target.value })} /></Field>
          <Field label="Venue" hint="Home pool always shows as SwimRVA-CSAC."><input className="field" value={meet.venue} onChange={(e) => setMeet({ venue: e.target.value })} /></Field>
          <Field label="Date"><input type="date" className="field" value={meet.date} onChange={(e) => setMeet({ date: e.target.value })} /></Field>
          <Field label="Warm-up"><input className="field" value={meet.warmUp} onChange={(e) => setMeet({ warmUp: e.target.value })} /></Field>
          <Field label="Session"><input className="field" value={meet.session} onChange={(e) => setMeet({ session: e.target.value })} /></Field>
          <Field label="Arrival"><input className="field" value={meet.arrival} onChange={(e) => setMeet({ arrival: e.target.value })} /></Field>
        </div>
        <div>
          <p className="mb-2 text-[12px] font-medium text-muted">{meet.status === 'past' ? 'Results' : 'Events'}</p>
          <div className="overflow-hidden rounded-card border border-line">
            <table className="w-full text-[13px]">
              <thead>
                <tr className="border-b border-line text-[11px] text-faint">
                  <th className="py-2 pl-3 text-left font-medium">Event</th>
                  <th className="py-2 text-left font-medium">#</th>
                  <th className="py-2 pr-3 text-right font-medium">{meet.status === 'past' ? 'Time' : 'Seed'}</th>
                </tr>
              </thead>
              <tbody>
                {meet.status === 'past'
                  ? rs.map((r) => (
                      <tr key={r.id} className="border-b border-line/70 last:border-b-0">
                        <td className="py-1 pl-3">{r.event}</td>
                        <td className="py-1 text-faint num">{meet.events.find((e) => e.event === r.event)?.eventNumber ?? '—'}</td>
                        <td className="py-1 pr-2 text-right">
                          <input
                            className="h-8 w-24 rounded-[6px] bg-transparent px-1.5 text-right outline-none num hover:bg-hover focus:bg-raised focus:ring-1 focus:ring-accent"
                            value={r.text}
                            onChange={(e) => setResults(results.map((x) => (x.id === r.id ? { ...x, text: e.target.value } : x)))}
                            aria-label={`${r.event} time`}
                          />
                        </td>
                      </tr>
                    ))
                  : meet.events.map((e) => (
                      <tr key={e.event} className="border-b border-line/70 last:border-b-0">
                        <td className="py-2 pl-3">{e.event}</td>
                        <td className="py-2 text-faint num">{e.eventNumber}</td>
                        <td className="py-2 pr-3 text-right num">{e.seedTime ? formatSwimTime(e.seedTime, e.seedApproximate) : 'NT'}</td>
                      </tr>
                    ))}
              </tbody>
            </table>
          </div>
        </div>
      </div>
    </div>
  )
}

/* ---------------------------------- Site --------------------------------- */

function SiteTab() {
  const { site, setSite } = usePreview()
  return (
    <div className="max-w-lg space-y-6">
      <Field label="Site name" hint="Shows in the sidebar and the browser tab.">
        <input className="field" value={site.siteName} onChange={(e) => setSite({ siteName: e.target.value })} />
      </Field>
      <div>
        <p className="mb-2 text-[12px] font-medium text-muted">Accent color</p>
        <div className="flex flex-wrap items-center gap-2">
          {accentSwatches.map((c) => (
            <button
              key={c}
              onClick={() => setSite({ accent: c })}
              aria-label={`Accent ${c}`}
              aria-pressed={site.accent.toLowerCase() === c.toLowerCase()}
              className={cx('inline-flex size-8 items-center justify-center rounded-full ring-offset-2 ring-offset-bg transition', site.accent.toLowerCase() === c.toLowerCase() ? 'ring-2 ring-fg' : 'ring-1 ring-line-strong hover:scale-105')}
              style={{ background: c }}
            >
              {site.accent.toLowerCase() === c.toLowerCase() && <Check className="size-4" style={{ color: c === '#FFFFFF' ? '#000' : '#fff' }} />}
            </button>
          ))}
          <label className="relative ml-1 inline-flex h-8 items-center gap-2 rounded-inner border border-line-strong px-2">
            <span className="size-4 rounded-full ring-1 ring-line-strong" style={{ background: site.accent }} />
            <input type="color" value={site.accent} onChange={(e) => setSite({ accent: e.target.value })} className="absolute inset-0 cursor-pointer opacity-0" aria-label="Custom accent" />
            <span className="font-mono text-[12px] text-muted uppercase">{site.accent}</span>
          </label>
        </div>
      </div>
      <div>
        <div className="mb-2 flex items-center">
          <p className="text-[12px] font-medium text-muted">Corner radius</p>
          <span className="ml-auto text-[12px] text-faint num">{site.radius}px</span>
        </div>
        <input type="range" min={0} max={20} value={site.radius} onChange={(e) => setSite({ radius: Number(e.target.value) })} className="w-full" aria-label="Corner radius" />
      </div>
      <div>
        <p className="mb-2 text-[12px] font-medium text-muted">Icon style</p>
        <Segmented label="Icon style" value={site.iconStyle} onChange={(iconStyle) => setSite({ iconStyle })} options={[{ value: 'bare', label: 'Bare white' }, { value: 'tile', label: 'On tiles' }]} />
        <div className="mt-3 flex gap-3">
          {['schoology', 'daylight', 'swimahead', 'github'].map((k) => <BrandIcon key={k} icon={k} size={18} />)}
        </div>
      </div>
    </div>
  )
}

/* -------------------------------- History -------------------------------- */

function HistoryTab() {
  const [reverted, setReverted] = useState<string | null>(null)
  return (
    <div className="space-y-3">
      <p className="text-[12.5px] text-muted">Snapshots of the site’s structure. Reverting is a preview for now.</p>
      <ol className="relative space-y-1 before:absolute before:top-3 before:bottom-3 before:left-[15px] before:w-px before:bg-line">
        {versionHistory.map((v, i) => (
          <li key={v.id} className="relative flex items-center gap-3 rounded-inner py-2 pr-2 pl-1">
            <span className={cx('relative z-10 ml-[10px] size-[11px] rounded-full ring-4 ring-bg', i === 0 ? 'bg-accent' : 'bg-line-strong')} />
            <span className="min-w-0 flex-1 pl-2">
              <span className="flex items-center gap-2 text-[13px] font-medium">
                {v.label}
                {i === 0 && <Badge tone="accent">Live</Badge>}
                {v.author === 'Muse' && <Badge>Muse</Badge>}
              </span>
              <span className="block text-[12px] text-muted">{v.summary}</span>
              <span className="block text-[11px] text-faint">{fmt.monthDayYear(v.at)} · {fmt.time(v.at)}</span>
            </span>
            {i > 0 && (
              <Button size="sm" variant={reverted === v.id ? 'secondary' : 'ghost'} icon={reverted === v.id ? Check : RotateCcw} onClick={() => setReverted(v.id)}>
                {reverted === v.id ? 'Previewing' : 'Revert'}
              </Button>
            )}
          </li>
        ))}
      </ol>
    </div>
  )
}

/* ---------------------------------- Page --------------------------------- */

export default function AdminPage() {
  const [tab, setTab] = useState<TabId>('links')
  const { site, setSite, setSections, setLinks } = usePreview()
  return (
    <Page wide>
      <PageHeader
        title="Admin"
        subtitle="What the site contains. Built for desktop."
        actions={
          <>
            <PreviewNote />
            <Button
              size="sm"
              variant="ghost"
              icon={RotateCcw}
              onClick={() => {
                setSite({ siteName: siteConfig.siteName, accent: siteConfig.accent, radius: siteConfig.radius, iconStyle: siteConfig.iconStyle })
                setSections(siteConfig.homeSections)
                setLinks(seedLinks)
              }}
            >
              Reset preview
            </Button>
          </>
        }
      />
      <div className="mb-4 flex items-center gap-2 rounded-inner border border-line px-3 py-2 text-[12px] text-muted lg:hidden">
        <Monitor className="size-4 shrink-0" /> Admin works best on a wider screen. Everything still works here.
      </div>
      <div className="grid grid-cols-1 items-start gap-6 xl:grid-cols-[minmax(0,1fr)_480px]">
        <Card className="min-w-0 p-pad">
          <Tabs
            value={tab}
            onChange={setTab}
            tabs={[
              { value: 'links', label: 'Links', icon: Link2 },
              { value: 'sections', label: 'Sections', icon: LayoutGrid },
              { value: 'classes', label: 'Classes', icon: School },
              { value: 'swim', label: 'Swim', icon: Waves },
              { value: 'site', label: 'Site', icon: Settings2 },
              { value: 'history', label: 'History', icon: History },
            ]}
          />
          <div className="pt-5">
            {tab === 'links' && <LinksTab />}
            {tab === 'sections' && <SectionsTab />}
            {tab === 'classes' && <ClassesTab />}
            {tab === 'swim' && <SwimTab />}
            {tab === 'site' && <SiteTab />}
            {tab === 'history' && <HistoryTab />}
          </div>
        </Card>
        <div className="min-w-0 xl:sticky xl:top-6">
          <LivePreview />
          <p className="mt-3 text-center text-[11px] text-faint">Changes apply to the whole app until you reload. {site.siteName !== 'Home' && `Site name: ${site.siteName}.`}</p>
        </div>
      </div>
    </Page>
  )
}

