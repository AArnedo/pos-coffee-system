import { OrderLine } from "./OrderLine"
import { OrderSummary } from "./OrderSummary"

export const OrderPanel = () => {
  return (
    <div className="h-full flex flex-col gap-4 ">
        <div className="flex justify-between items-center">
            <span className="text-2xl font-bold">Pedido #0427</span>
            <span className="text-muted text-sm">4 articulos</span>
        </div>
        <div className="flex justify-between bg-canvas p-2 rounded-xl">
            <button className="border border-line rounded-xl px-8 py-2 text-sm font-semibold bg-surface">Para tomar aqui</button>
            <button className="text-muted text-sm px-8">Para llevar</button>
        </div>
        <div className="flex flex-1 shrink-0 flex-col gap-4 overflow-auto min-h-0">
            <OrderLine/>
        </div>
        <hr/>
        <div className="">
            <OrderSummary/>
        </div>
    </div>
  )
}
