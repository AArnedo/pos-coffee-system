export const ModifierPanel = () => {
  return (
    <div className="flex items-center gap-6 bg-surface px-8 py-4 rounded-2xl">
        <div className="flex flex-col gap-2">
            <span className="text-xs font-light uppercase">Personalizar</span>
            <span className="text-ink text-lg font-bold">Flat White</span>
        </div>
        <div className="flex flex-wrap gap-2">
            <button className="px-4 py-2 border border-line rounded-2xl text-sm">Entera</button>
            <button className="px-4 py-2 border border-line rounded-2xl text-sm">Avena +0,40</button>
            <button className="px-4 py-2 border border-line rounded-2xl text-sm">Sin Lactosa</button>
            <button className="px-4 py-2 border border-line rounded-2xl text-sm">Decaf</button>
            <button className="px-4 py-2 border border-line rounded-2xl text-sm">Extra Shot +0,50</button>
        </div>
    </div>
  )
}
