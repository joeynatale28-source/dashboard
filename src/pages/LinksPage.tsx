import { useMemo, useState } from 'react'
import { Clock, Pencil, Plus, Search, SearchX, Star } from 'lucide-react'
import { Page } from '../components/layout/AppShell'
import { Button, cx, EmptyState, ExternalHint, ExternalLink, IconButton, PageHeader } from '../components/ui/primitives'
import { BrandIcon } from '../components/ui/BrandIcon'
import { blankLink, CATEGORIES, LinkEditorModal } from '../components/links/LinkEditor'
import { usePreview } from '../state/PreviewState'
import { linkGroups } from '../data/links'
import type { Link } from '../types'

function LinkTile({ link, onEdit, onToggleFav }: { link: Link; onEdit: () => void; onToggleFav: () => void }) {
  const soon = link.status === 'coming-soon' || !link.url
  const body = (
    <>
      <BrandIcon icon={link.icon} scale={link.iconScale} size={22} />
      <span className="min-w-0 flex-1">
        <span className="flex items-center gap-1.5 text-[13.5px] font-medium">
          <span className="truncate">{link.title}</span>
          {soon && <span className="rounded-full border border-line-strong px-1.5 text-[10px] font-medium text-faint">TBD</span>}
        </span>
        <span className="block truncate text-[12px] text-faint">{soon ? 'Coming soon' : link.description}</span>
      </span>
    </>
  )
  return (
    <div
      className={cx(
        'group relative flex items-center gap-3 rounded-card border bg-surface px-4 py-3.5 transition-colors',
        soon ? 'border-dashed border-line-strong' : 'border-line hover:border-line-strong hover:bg-raised',
      )}
    >
      {soon ? (
        <div className="flex min-w-0 flex-1 items-center gap-3 opacity-70" aria-disabled>
          {body}
        </div>
      ) : (
        <ExternalLink href={link.url!} className="flex min-w-0 flex-1 items-center gap-3 after:absolute after:inset-0 after:content-['']">
          {body}
        </ExternalLink>
      )}
      <div className="relative z-10 flex items-center opacity-100 transition-opacity md:opacity-0 md:group-focus-within:opacity-100 md:group-hover:opacity-100">
        <IconButton icon={Pencil} label={`Edit ${link.title}`} onClick={onEdit} />
      </div>
      <button
        onClick={onToggleFav}
        aria-label={link.favorite ? `Unpin ${link.title}` : `Pin ${link.title}`}
        aria-pressed={link.favorite}
        className={cx('relative z-10 inline-flex size-8 items-center justify-center rounded-inner hover:bg-hover', link.favorite ? 'text-fg' : 'text-faint')}
      >
        <Star className="size-4" fill={link.favorite ? 'currentColor' : 'none'} />
      </button>
      {!soon && <ExternalHint />}
    </div>
  )
}

export default function LinksPage() {
  const { links, setLinks } = usePreview()
  const [q, setQ] = useState('')
  const [editing, setEditing] = useState<Link | null>(null)

  const filtered = useMemo(() => {
    const t = q.trim().toLowerCase()
    return t ? links.filter((l) => `${l.title} ${l.category} ${l.description ?? ''}`.toLowerCase().includes(t)) : links
  }, [q, links])
  const favorites = filtered.filter((l) => l.favorite && l.url)

  const save = (l: Link) => setLinks(links.some((x) => x.id === l.id) ? links.map((x) => (x.id === l.id ? l : x)) : [...links, l])
  const toggleFav = (id: string) => setLinks(links.map((l) => (l.id === id ? { ...l, favorite: !l.favorite } : l)))

  return (
    <Page>
      <PageHeader
        title="Links"
        subtitle="Everything opens in a new tab."
        actions={<Button variant="primary" icon={Plus} onClick={() => setEditing(blankLink())}>Add link</Button>}
      />

      <div className="relative mb-6 max-w-md">
        <Search className="pointer-events-none absolute top-1/2 left-3 size-4 -translate-y-1/2 text-faint" />
        <input value={q} onChange={(e) => setQ(e.target.value)} placeholder="Filter links" className="field h-10 pl-9" aria-label="Filter links" />
      </div>

      {filtered.length === 0 ? (
        <EmptyState icon={SearchX} title={`No links match “${q}”`} body="Try a category like School or Swim, or add it as a new link." action={<Button icon={Plus} onClick={() => setEditing({ ...blankLink(), title: q })}>Add “{q}”</Button>} />
      ) : (
        <div className="space-y-8">
          {favorites.length > 0 && (
            <section>
              <h2 className="mb-3 flex items-center gap-2 text-[12px] font-medium text-muted">
                <Star className="size-3.5" /> Favorites <span className="text-faint">· pinned on Home</span>
              </h2>
              <div className="flex flex-wrap gap-2">
                {favorites.map((l) => (
                  <ExternalLink key={l.id} href={l.url!} className="flex items-center gap-2 rounded-full border border-line bg-surface py-1.5 pr-3.5 pl-2.5 text-[12.5px] transition-colors hover:border-line-strong hover:bg-raised">
                    <BrandIcon icon={l.icon} scale={l.iconScale} size={16} variant="bare" />
                    {l.title}
                  </ExternalLink>
                ))}
              </div>
            </section>
          )}
          {CATEGORIES.map((cat) => {
            const list = filtered.filter((l) => l.category === cat)
            if (list.length === 0) return null
            const group = linkGroups.find((g) => g.category === cat)
            return (
              <section key={cat}>
                <h2 className="mb-3 flex items-baseline gap-2">
                  <span className="text-[13px] font-semibold">{cat}</span>
                  <span className="text-[12px] text-faint">{group?.description}</span>
                </h2>
                <div className="grid gap-2 sm:grid-cols-2 lg:grid-cols-3">
                  {list.map((l) => (
                    <LinkTile key={l.id} link={l} onEdit={() => setEditing(l)} onToggleFav={() => toggleFav(l.id)} />
                  ))}
                </div>
              </section>
            )
          })}
          <p className="flex items-center gap-1.5 text-[11.5px] text-faint">
            <Clock className="size-3.5" /> Drive is a placeholder until you pick what it should be. Placeholder URLs use example.com.
          </p>
        </div>
      )}

      <LinkEditorModal link={editing} onClose={() => setEditing(null)} onSave={save} onDelete={(id) => setLinks(links.filter((l) => l.id !== id))} />
    </Page>
  )
}
