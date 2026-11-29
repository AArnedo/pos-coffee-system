import type { Product } from "../../data/products"
import { formatPrice } from "../../utils/formatPrice"

type ProductCardProps = {
    product: Product
}

export const ProductCard = ({ product }: ProductCardProps) => {
  return (
    <button className="flex flex-col items-start gap-2 bg-canvas p-4 w-40 rounded-2xl border border-line-soft">
        <span className="font-semibold">{product.name}</span>
        <span className="text-ink opacity-60 text-sm">{`${formatPrice((product.price))}`}</span>
    </button>
  )
}
