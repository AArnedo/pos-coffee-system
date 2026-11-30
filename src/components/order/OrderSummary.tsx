export const OrderSummary = () => {
  return (
    <div className="flex flex-col gap-4">
        <div className="flex justify-between">
            <span>Base imponible</span>
            <span>10,90 €</span>
        </div>
        <div className="flex justify-between">
            <span>IVA 10%</span>
            <span>1,09 €</span>
        </div>
        <div className="flex justify-between">
            <span>Total</span>
            <span>11.99 €</span>
        </div>
        <div className="flex justify-around">
            <button>Efectivo</button>
            <button>Tarjeta</button>
        </div>
        <button className="w-full bg-accent text-canvas text-center py-4 rounded-2xl">Cobrar 11.99 €</button>
    </div>
  )
}
