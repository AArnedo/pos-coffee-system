export const OrderLine = () => {
  return (
    <div className="flex shrink-0 items-center gap-3 bg-canvas py-4 px-2 rounded-xl">
        <div className="flex flex-1 min-w-0 flex-col ">
            <span className="text-ink font-semibold text-sm">Tostadas Aguacates</span>
            <span className="text-muted text-xs">Avena 3.60€</span>
        </div>
        <div className="flex gap-2 font-semibold">
            <button type="button" aria-label="Quitar uno">-</button>
            <span className="w-6 text-center">1</span>
            <button type="button" aria-label="Agregar uno">+</button>
        </div>
        <div className="w-16 text-right">
            <span className=" text-ink font-semibold text-sm">3.60 €</span>
        </div>
    </div>
  )
}
