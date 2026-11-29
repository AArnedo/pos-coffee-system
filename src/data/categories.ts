export type ProductCategory = 'coffee' | 'tea' | 'cold' | 'bakery' | 'brunch'
export type CategoryId = ProductCategory | 'all'

export type Category = {
    id: CategoryId;
    label: string;
}

export const categories: Category[] = [
    {id: "all" , label: "Todos"},
    {id: "coffee", label: "Café"},
    {id: "tea", label: "Té y Matcha"},
    {id: "cold", label: "Frías"},
    {id: "bakery", label: "Bollería"},
    {id: "brunch", label: "Brunch"},
]