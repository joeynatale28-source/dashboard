import { useMemo, useState } from 'react'
import { Ellipsis, Pencil, Plus, Search, Star, Trash2 } from 'lucide-react'
import { useStore } from '../state/store'
import { categories } from '../data/links'
import { BrandIcon, IconTile, iconKeys } from '../components/ui/BrandIcon'
import { Dialog, Empty, Menu, Page, PageHead, Section, cx } from '../components/ui/ui'
import type { Link, LinkCategory } from '../types'

function LinkTile({ link, onMenu }: { link: Link; onMenu: (el: HTMLElement, l: Link) => void }) {
  const status = link.comingSoon ? null : link.url ? new URL(link.url).hostname.replace(/^www\./, '') : 'Link not set'
  const body = (
    <>
      <IconTile icon={link.icon} scale={link.scale} size={44} />
      <span className="min-w-0 flex-1">
        <span className="block text-[15px] leading-6 font-medium [overflow-wrap:anywhere]">{link.comingSoon ? `${link.name} — coming soon` : link.name}</span>
        {status && <span className="t-meta block [overflow-wrap:anywhere]">{status}</span>}
      </span>
    </>
  )
  return (
    <div className="group relative flex min-h-[68px] items-center rounded-xl transition-colors hover:bg-[var(--hover)]">
      {link.url && !link.comingSoon ? (
        <a href={link.url} target="_blank" rel="noreferrer" className="flex min-w-0 flex-1 items-center gap-3.5 px-3 py-2.5">{body}</a>
      ) : (
        <div className="flex min-w-0 flex-1 items-center gap-3.5 px-3 py-2.5">{body}</div>
      )}
      <button
        className="icon-btn mr-1.5 opacity-50 transition-opacity group-hover:opacity-100 focus-visible:opacity-100"
        aria-label={`Edit ${link.name}`}
        onClick={(e) => onMenu(e.currentTarget, link)}
      >
        <Ellipsis size={18} strokeWidth={1.75} />
      </button>
    </div>
  )
}

function LinkDialog({ initial, onClose, onSave }: { initial: Link | null; onClose: () => void; onSave: (l: Link) => void }) {
  const [name, setName] = useState(initial?.name ?? '')
  const [url, setUrl] = useState(initial?.url ?? '')
  const [category, setCategory] = useState<LinkCategory>(initial?.category ?? 'School')
  const [icon, setIcon] = useState(initial?.icon ?? iconKeys[0])
  const ok = name.trim().length > 0
  const save = () => {
    if (!ok) return
    onSave({
      id: initial?.id ?? `l-${Date.now()}`,
      name: name.trim(),
      url: url.trim() ? (/^https?:\/\//.test(url.trim()) ? url.trim() : `https://${url.trim()}`) : null,
      category,
      icon,
      scale: initial?.scale ?? 1,
      favorite: initial?.favorite ?? false,
    })
  }
  return (
    <Dialog
      open
      onClose={onClose}
      title={initial ? 'Edit link' : 'Add link'}
      width={480}
      footer={
        <>
          <button className="btn" onClick={onClose}>Cancel</button>
          <button className="btn primary" disabled={!ok} onClick={save}>{initial ? 'Save' : 'Add link'}</button>
        </>
      }
    >
      <div className="space-y-4">
        <label className="block">
          <span className="t-label mb-1.5 block">Name</span>
          <input className="inp" autoFocus value={name} onChange={(e) => setName(e.target.value)} />
        </label>
        <label className="block">
          <span className="t-label mb-1.5 block">Address</span>
          <input className="inp" inputMode="url" value={url} onChange={(e) => setUrl(e.target.value)} placeholder="Leave empty if you don’t have it yet" />
        </label>
        <label className="block">
          <span className="t-label mb-1.5 block">Category</span>
          <select className="inp" value={category} onChange={(e) => setCategory(e.target.value as LinkCategory)}>
            {categories.map((c) => <option key={c}>{c}</option>)}
          </select>
        </label>
        <div>
          <span className="t-label mb-1.5 block">Icon</span>
          <div className="grid grid-cols-6 gap-2">
            {iconKeys.map((k) => (
              <button
                key={k}
                type="button"
                aria-label={k}
                aria-pressed={icon === k}
                onClick={() => setIcon(k)}
                className={cx(
                  'grid aspect-square place-items-center rounded-xl border transition-colors',
                  icon === k ? 'border-[var(--ink)] bg-[var(--sel)]' : 'border-line hover:bg-[var(--hover)]',
                )}
              >
                <BrandIcon icon={k} size={22} />
              </button>
            ))}
          </div>
        </div>
      </div>
    </Dialog>
  )
}

export default function LinksPage() {
  const { prefs, savePrefs } = useStore()
  const [q, setQ] = useState('')
  const [menu, setMenu] = useState<{ el: HTMLElement; link: Link } | null>(null)
  const [editing, setEditing] = useState<Link | null | 'new'>(null)

  const setLinks = (links: Link[]) => savePrefs({ ...prefs, links })
  const shown = useMemo(() => {
    const t = q.trim().toLowerCase()
    return t ? prefs.links.filter((l) => `${l.name} ${l.category}`.toLowerCase().includes(t)) : prefs.links
  }, [q, prefs.links])
  const favorites = shown.filter((l) => l.favorite)

  const onMenu = (el: HTMLElement, link: Link) => setMenu({ el, link })

  return (
    <Page>
      <PageHead
        title="Links"
        actions={
          <button className="btn" onClick={() => setEditing('new')}>
            <Plus size={16} strokeWidth={2} /> Add link
          </button>
        }
      />
      <label className="relative mb-6 block">
        <Search size={17} strokeWidth={1.75} className="pointer-events-none absolute top-1/2 left-4 -translate-y-1/2 text-ink3" />
        <input className="inp !pl-11" type="search" value={q} onChange={(e) => setQ(e.target.value)} placeholder="Search links" aria-label="Search links" />
      </label>

      {shown.length === 0 && <Empty icon={Search} title="No links match" body="Try a shorter word." />}

      {favorites.length > 0 && (
        <Section title="Favorites" first>
          <div className="grid grid-cols-1 gap-x-2 sm:grid-cols-2">
            {favorites.map((l) => <LinkTile key={l.id} link={l} onMenu={onMenu} />)}
          </div>
        </Section>
      )}
      {categories.map((c, i) => {
        const list = shown.filter((l) => l.category === c && !l.favorite)
        if (!list.length) return null
        return (
          <Section key={c} title={c} first={!favorites.length && i === 0}>
            <div className="grid grid-cols-1 gap-x-2 sm:grid-cols-2">
              {list.map((l) => <LinkTile key={l.id} link={l} onMenu={onMenu} />)}
            </div>
          </Section>
        )
      })}

      {menu && (
        <Menu
          anchor={menu.el}
          onClose={() => setMenu(null)}
          items={[
            { label: 'Edit', icon: Pencil, onSelect: () => setEditing(menu.link) },
            {
              label: 'Favorite',
              icon: Star,
              checked: menu.link.favorite,
              onSelect: () => setLinks(prefs.links.map((l) => (l.id === menu.link.id ? { ...l, favorite: !l.favorite } : l))),
            },
            { label: 'Remove', icon: Trash2, danger: true, onSelect: () => setLinks(prefs.links.filter((l) => l.id !== menu.link.id)) },
          ]}
        />
      )}
      {editing && (
        <LinkDialog
          initial={editing === 'new' ? null : editing}
          onClose={() => setEditing(null)}
          onSave={(l) => {
            setLinks(editing === 'new' ? [...prefs.links, l] : prefs.links.map((x) => (x.id === l.id ? { ...x, ...l, comingSoon: l.url ? undefined : x.comingSoon } : x)))
            setEditing(null)
          }}
        />
      )}
    </Page>
  )
}
