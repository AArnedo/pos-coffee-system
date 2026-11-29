export type Category = {
    id: string;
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