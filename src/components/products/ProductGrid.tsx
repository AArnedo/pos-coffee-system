import { products } from "../../data/products"
import { ProductCard } from "./ProductCard"
import { type CategoryId } from '../../data/categories'

type ProductGridProps = {
  activeCategory: CategoryId;
}

export const ProductGrid = ({activeCategory} : ProductGridProps) => {

  const filteredProducts = products.filter((product) => activeCategory === 'all' || product.group === activeCategory)
  
  return (
    <div className="grid grid-cols-[repeat(auto-fill,minmax(10rem,1fr))] gap-4 py-4">
      {filteredProducts.map((item) =>(
        <ProductCard key={item.id} product={item} />
      ))}
    </div>
  )
}
