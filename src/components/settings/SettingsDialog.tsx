import { useEffect, useState, type ReactNode } from 'react'
import { ArrowDown, ArrowUp, Bot, KeyRound, Palette as PaletteIcon, SlidersHorizontal, Star, UserRound, X, type LucideIcon } from 'lucide-react'
import { useStore, type Prefs } from '../../state/store'
import { quizzes } from '../../data/quizzes'
import { audit, MUSE, syncStatus } from '../../data/muse'
import { passkeys, profile, sessions } from '../../data/account'
import { meetName, pastMeets, results, upcomingMeets } from '../../data/swim'
import { fmt, relDay } from '../../lib/dates'
import { swimTime } from '../../lib/swim'
import { Avatar } from '../layout/Shell'
import { BrandIcon } from '../ui/BrandIcon'
import { Dialog, Dot, Seg, Toggle, cx } from '../ui/ui'
import type { HomeBlock } from '../../types'

type SectionId = 'general' | 'appearance' | 'customize' | 'assistant' | 'account'
const SECTIONS: { id: SectionId; label: string; icon: LucideIcon }[] = [
  { id: 'general', label: 'General', icon: UserRound },
  { id: 'appearance', label: 'Appearance', icon: PaletteIcon },
  { id: 'customize', label: 'Customize', icon: SlidersHorizontal },
  { id: 'assistant', label: 'Assistant', icon: Bot },
  { id: 'account', label: 'Account', icon: KeyRound },
]

const BLOCKS: { id: HomeBlock; label: string }[] = [
  { id: 'today', label: 'Today' },
  { id: 'due', label: 'Due soon' },
  { id: 'meet', label: 'Next meet' },
  { id: 'favorites', label: 'Favorites row' },
]

/* Letter-style grouped rows */
function Group({ title, children, note }: { title?: string; children: ReactNode; note?: ReactNode }) {
  return (
    <section className="mb-7">
      {title && <h3 className="t-label mb-2 px-1">{title}</h3>}
      <div className="overflow-hidden rounded-xl border border-line">{children}</div>
      {note && <p className="t-meta mt-2 px-1">{note}</p>}
    </section>
  )
}

function Row({ label, sub, children }: { label: ReactNode; sub?: ReactNode; children?: ReactNode }) {
  return (
    <div className="flex min-h-14 flex-wrap items-center gap-x-4 gap-y-2 border-b border-line px-4 py-2.5 last:border-b-0">
      <div className="min-w-0 flex-1">
        <div className="text-[15px] leading-6">{label}</div>
        {sub && <div className="t-sub">{sub}</div>}
      </div>
      {children}
    </div>
  )
}

function General({ d, set }: { d: Prefs; set: (p: Partial<Prefs>) => void }) {
  return (
    <>
      <Group title="Profile">
        <Row label="Photo" sub="Upload comes with the logic pass">
          <Avatar size={40} />
        </Row>
        <Row label="Name">
          <input className="inp" style={{ width: 224, maxWidth: "100%" }} value={d.displayName} onChange={(e) => set({ displayName: e.target.value })} aria-label="Name" />
        </Row>
      </Group>
      <Group title="Calendar">
        <Row label="Week starts on">
          <Seg
            label="Week starts on"
            value={d.weekStart}
            onChange={(v) => set({ weekStart: v })}
            options={[{ value: 'sunday', label: 'Sunday' }, { value: 'monday', label: 'Monday' }]}
          />
        </Row>
      </Group>
    </>
  )
}

function Appearance({ d, set }: { d: Prefs; set: (p: Partial<Prefs>) => void }) {
  return (
    <Group title="Theme">
      <Row label="Appearance">
        <Seg
          label="Theme"
          value={d.theme}
          onChange={(v) => set({ theme: v })}
          options={[{ value: 'dark', label: 'Dark' }, { value: 'light', label: 'Light' }, { value: 'system', label: 'System' }]}
        />
      </Row>
    </Group>
  )
}

function Customize({ d, set }: { d: Prefs; set: (p: Partial<Prefs>) => void }) {
  const move = (i: number, by: number) => {
    const links = [...d.links]
    const j = i + by
    if (j < 0 || j >= links.length) return
    ;[links[i], links[j]] = [links[j], links[i]]
    set({ links })
  }
  return (
    <>
      <p className="t-sub mb-6">UI preview — changes aren’t saved yet.</p>
      <Group title="Home blocks">
        {BLOCKS.map((b) => (
          <Row key={b.id} label={b.label}>
            <Toggle label={b.label} on={d.homeBlocks[b.id]} onChange={(v) => set({ homeBlocks: { ...d.homeBlocks, [b.id]: v } })} />
          </Row>
        ))}
      </Group>
      <Group title="Links" note="Add new links from the Links page.">
        {d.links.map((l, i) => (
          <Row key={l.id} label={<span className="flex items-center gap-3"><BrandIcon icon={l.icon} size={18} scale={l.scale} />{l.name}</span>}>
            <div className="flex items-center gap-1">
              <button
                className={cx('icon-btn', l.favorite ? 'text-ink' : 'text-ink3')}
                aria-label={l.favorite ? `Unfavorite ${l.name}` : `Favorite ${l.name}`}
                aria-pressed={l.favorite}
                onClick={() => set({ links: d.links.map((x) => (x.id === l.id ? { ...x, favorite: !x.favorite } : x)) })}
              >
                <Star size={17} strokeWidth={1.75} fill={l.favorite ? 'currentColor' : 'none'} />
              </button>
              <button className="icon-btn text-ink2" aria-label={`Move ${l.name} up`} disabled={i === 0} onClick={() => move(i, -1)}>
                <ArrowUp size={17} strokeWidth={1.75} />
              </button>
              <button className="icon-btn text-ink2" aria-label={`Move ${l.name} down`} disabled={i === d.links.length - 1} onClick={() => move(i, 1)}>
                <ArrowDown size={17} strokeWidth={1.75} />
              </button>
            </div>
          </Row>
        ))}
      </Group>
      <Group title="Classes">
        {d.classes.map((c) => (
          <Row key={c.id} label={<span className="flex items-center gap-3"><Dot color={c.color} />{c.name}</span>} sub={`${c.teacher} · Room ${c.room}`} />
        ))}
      </Group>
      <Group title="Swim meets">
        {[...upcomingMeets, ...pastMeets].map((m) => (
          <Row key={m.id} label={m.name} sub={`${fmt.mdy(m.date)} · ${m.venue}`} />
        ))}
      </Group>
      <Group title="Results">
        {[...results].sort((a, b) => b.date.localeCompare(a.date)).map((r) => (
          <Row key={r.id} label={r.event} sub={`${meetName(r.meetId)} · ${fmt.mdy(r.date)}`}>
            <span className="text-[15px] tabular-nums">{swimTime(r.seconds, r.approximate)}</span>
          </Row>
        ))}
      </Group>
    </>
  )
}

function Assistant({ d, set }: { d: Prefs; set: (p: Partial<Prefs>) => void }) {
  const pending = quizzes.filter((q) => q.status === 'pending')
  const [decided, setDecided] = useState<Record<string, 'Approved' | 'Rejected'>>({})
  return (
    <>
      <Group title="Welcome message">
        <div className="p-4">
          <textarea className="inp" value={d.welcome} onChange={(e) => set({ welcome: e.target.value })} aria-label="Welcome message" />
          <p className="t-label mt-4 mb-1.5">Preview</p>
          <p className="t-body text-ink2">{d.welcome || 'Nothing to show.'}</p>
        </div>
      </Group>
      <Group title="Waiting for approval">
        {pending.map((q) => (
          <Row key={q.id} label={q.title} sub={`${MUSE} drafted a ${q.questions.length}-question quiz · ${q.subject}`}>
            {decided[q.id] ? (
              <span className="t-sub">{decided[q.id]}</span>
            ) : (
              <div className="flex gap-2">
                <button className="btn sm" onClick={() => setDecided({ ...decided, [q.id]: 'Rejected' })}>Reject</button>
                <button className="btn sm primary" onClick={() => setDecided({ ...decided, [q.id]: 'Approved' })}>Approve</button>
              </div>
            )}
          </Row>
        ))}
      </Group>
      <Group title="Sync">
        {syncStatus.map((s) => (
          <Row
            key={s.label}
            label={<span className="flex items-center gap-2.5">{s.state === 'failed' && <Dot color="var(--danger)" />}{s.label}</span>}
            sub={s.state === 'failed' ? `Failed ${fmt.time(s.at)} · ${s.detail}` : `Synced ${fmt.time(s.at)} · ${s.detail}`}
          />
        ))}
      </Group>
      <Group title="Activity">
        <div className="overflow-x-auto">
          <table className="w-full min-w-[520px] text-left text-[13.5px]">
            <thead>
              <tr className="t-label border-b border-line">
                <th className="px-4 py-2.5 font-medium">When</th>
                <th className="px-4 py-2.5 font-medium">Who</th>
                <th className="px-4 py-2.5 font-medium">What</th>
              </tr>
            </thead>
            <tbody>
              {audit.map((a) => (
                <tr key={a.id} className="border-b border-line last:border-b-0 align-top">
                  <td className="px-4 py-3 whitespace-nowrap text-ink2 tabular-nums">{relDay(a.at)} {fmt.time(a.at)}</td>
                  <td className="px-4 py-3 whitespace-nowrap">{a.actor}</td>
                  <td className="px-4 py-3">{a.action} <span className="text-ink2">· {a.target}</span></td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </Group>
    </>
  )
}

function Account() {
  return (
    <>
      <Group title="Signed in as">
        <Row label={profile.name} sub={profile.detail}><Avatar size={36} /></Row>
      </Group>
      <Group title="Passkeys">
        {passkeys.map((p) => <Row key={p.id} label={p.name} sub={`Added ${fmt.mdy(p.added)}`} />)}
      </Group>
      <Group title="Sessions" note="Sample data. Real passkeys and sessions arrive with sign-in.">
        {sessions.map((s) => (
          <Row key={s.id} label={s.device} sub={s.current ? 'This device' : `Last active ${relDay(s.lastActive).toLowerCase()} ${fmt.time(s.lastActive)}`} />
        ))}
      </Group>
    </>
  )
}

/** One Settings modal: staged edits, applied only on Save changes. */
export function SettingsDialog() {
  const { settings, setSettings, prefs, savePrefs } = useStore()
  const [section, setSection] = useState<SectionId>('general')
  const [draft, setDraft] = useState<Prefs>(prefs)
  useEffect(() => {
    if (settings) setDraft(prefs)
  }, [settings, prefs])
  const set = (p: Partial<Prefs>) => setDraft((d) => ({ ...d, ...p }))
  const dirty = JSON.stringify(draft) !== JSON.stringify(prefs)
  const close = () => setSettings(false)
  const current = SECTIONS.find((s) => s.id === section)!

  return (
    <Dialog open={settings} onClose={close} title="Settings" width={900} sheet bare>
      <div className="flex h-full flex-col sm:h-[min(680px,calc(100dvh-48px))] sm:flex-row">
        <nav className="flex shrink-0 gap-1 overflow-x-auto border-b border-line p-3 sm:w-[240px] sm:flex-col sm:overflow-visible sm:border-r sm:border-b-0 sm:bg-[var(--side)] sm:p-3">
          <div className="hidden items-center px-3 pt-1 pb-3 sm:flex">
            <h2 className="text-[15.5px] font-semibold">Settings</h2>
          </div>
          {SECTIONS.map((s) => (
            <button
              key={s.id}
              onClick={() => setSection(s.id)}
              aria-current={section === s.id ? 'page' : undefined}
              className={cx(
                'flex h-11 shrink-0 items-center gap-3 rounded-[10px] px-3 text-[14.5px] whitespace-nowrap transition-colors',
                section === s.id ? 'bg-[var(--side-sel)] font-semibold text-ink' : 'text-ink2 hover:bg-[var(--side-hover)]',
              )}
            >
              <s.icon size={18} strokeWidth={1.75} />
              {s.label}
            </button>
          ))}
        </nav>
        <div className="flex min-h-0 min-w-0 flex-1 flex-col">
          <div className="flex min-h-14 items-center gap-2 border-b border-line pr-3 pl-6">
            <h2 className="flex-1 text-[15.5px] font-semibold">{current.label}</h2>
            <button className="icon-btn" aria-label="Close" onClick={close}>
              <X size={18} strokeWidth={1.75} />
            </button>
          </div>
          <div className="min-h-0 flex-1 overflow-y-auto px-6 py-6">
            {section === 'general' && <General d={draft} set={set} />}
            {section === 'appearance' && <Appearance d={draft} set={set} />}
            {section === 'customize' && <Customize d={draft} set={set} />}
            {section === 'assistant' && <Assistant d={draft} set={set} />}
            {section === 'account' && <Account />}
          </div>
          <div className="flex items-center justify-end gap-2 border-t border-line px-6 py-3">
            {dirty && <span className="t-meta mr-auto">Unsaved changes</span>}
            <button className="btn" disabled={!dirty} onClick={() => setDraft(prefs)}>Discard</button>
            <button className="btn primary" disabled={!dirty} onClick={() => savePrefs(draft)}>Save changes</button>
          </div>
        </div>
      </div>
    </Dialog>
  )
}
