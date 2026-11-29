import { products } from "../../data/products"
import { ProductCard } from "./ProductCard"
import { type CategoryId } from '../../data/categories'

type ProductGridProps = {
  activeCategory: CategoryId;
}

export const ProductGrid = ({activeCategory} : ProductGridProps) => {

  const filteredProducts = products.filter((product) => activeCategory === 'all' || product.group === activeCategory)
  
  return (
    <div className="flex gap-4 flex-wrap py-4">
      {filteredProducts.map((item) =>(
        <ProductCard key={item.id} product={item} />
      ))}
    </div>
  )
}
