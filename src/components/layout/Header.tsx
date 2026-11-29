import { CiSearch } from "react-icons/ci";


export const Header = () => {
  return (
    <div className="flex justify-between py-10 px-4">
        <div>
            <span className="text-sm text-muted">Miercoles . Turno de mañana</span>
            <h2 className="text-3xl text-ink font-bold">Nueva venta</h2>
        </div>
        <div className="flex items-center gap-2 p-2 px-4 rounded-2xl min-w-98 bg-canvas">
            <CiSearch size={20}/>
            <input type="text" className="w-full" placeholder="Buscar producto"/>
        </div>
    </div>
  )
}
