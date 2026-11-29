import { PiCoffee } from "react-icons/pi";
import { IoBagOutline } from "react-icons/io5";
import { CiViewList } from "react-icons/ci";
import { IoMdStats } from "react-icons/io";
import { IoSunnyOutline } from "react-icons/io5";

export const Sidebar = () => {
  return (
    <div className="w-22 shrink-0 flex flex-col justify-between items-center py-10">
        <div>
            <button className="bg-ink text-canvas rounded-2xl size-12 flex justify-center items-center">
                <PiCoffee size={22}/>
            </button>
            <div className="pt-14 flex items-center flex-col gap-10">
                <button className="flex items-center justify-center bg-surface text-accent shadow-pill rounded-2xl size-12"><IoBagOutline size={22}/></button>
                <button className="text-muted"><CiViewList size={22}/></button>
                <button className="text-muted"><IoMdStats size={22}/></button>
                <button className="text-muted"><IoSunnyOutline size={22}/></button>
            </div>
        </div>
        <div>
            <button className="rounded-full bg-accent-avatar border-2 border-white text-accent-dark font-extrabold size-11 text-sm">B1</button>
        </div>
    </div>
  )
}
