import { Link } from 'react-router-dom'
import { ArrowRight, Box } from 'lucide-react'
import ProductArt from '../art/ProductArt'
import FavoriteButton from '../common/FavoriteButton'
import { discountPercent, formatPrice } from '../../utils/format'
import type { Product } from '../../types'

export default function ProductCard({ product }: { product: Product }) {
  const off = discountPercent(product.price, product.originalPrice)
  const href = `/product/${product.slug}`
  return (
    <article className="glass lift group flex flex-col overflow-hidden rounded-3xl">
      <div className="relative aspect-[4/3] overflow-hidden">
        <Link to={href} aria-label={`View ${product.name}`} tabIndex={-1} className="block h-full">
          <div className="h-full transition-transform duration-700 group-hover:scale-105"><ProductArt kind={product.kind} accent={product.accent} title={product.name} /></div>
        </Link>
        <div className="pointer-events-none absolute inset-x-3 top-3 flex items-start justify-between">
          <div className="flex flex-col items-start gap-1.5">
            {product.has3D && <span className="pointer-events-auto inline-flex items-center gap-1 rounded-lg border border-electric/60 bg-brand/30 px-2 py-0.5 text-xs font-bold text-white backdrop-blur"><Box size={12} />3D</span>}
            {product.badge && <span className="rounded-full bg-violet/80 px-2.5 py-0.5 text-[11px] font-semibold">{product.badge}</span>}
          </div>
          <FavoriteButton productId={product.id} productName={product.name} className="pointer-events-auto" />
        </div>
      </div>
      <div className="flex flex-1 flex-col p-5">
        <h3 className="font-display text-lg font-semibold"><Link to={href} className="hover:text-neon">{product.name}</Link></h3>
        <p className="mt-1 text-sm text-muted">{product.tagline}</p>
        <div className="mt-3 flex items-baseline gap-2">
          <span className="text-xl font-bold">{formatPrice(product.price)}</span>
          {off > 0 && <span className="text-xs text-muted line-through">{formatPrice(product.originalPrice!)}</span>}
          {off > 0 && <span className="text-xs font-semibold text-emerald-300">-{off}%</span>}
        </div>
        <Link to={href} className="mt-5 inline-flex items-center justify-center gap-2 rounded-full border border-brand/70 bg-brand/15 px-4 py-2.5 text-sm font-semibold transition hover:border-neon hover:bg-brand/30 hover:shadow-[0_0_20px_rgba(0,200,255,.3)]">
          View Details <ArrowRight size={15} />
        </Link>
      </div>
    </article>
  )
}
