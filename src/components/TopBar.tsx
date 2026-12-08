import { RiSearchLine, RiNotification3Line, RiUser3Line, RiArrowDownSLine } from "react-icons/ri";

const TopBar = ()=>{
    return (
        <header className="flex flex-wrap items-center justify-between gap-4 rounded-3xl border border-slate-200 bg-white/90 px-6 py-4 shadow-sm backdrop-blur">
            <div className="flex w-full max-w-md items-center gap-3 rounded-2xl border border-slate-200 bg-slate-50 px-4 py-2.5 text-sm text-slate-500">
                <RiSearchLine size={18} className="text-slate-400" />
                <input
                    type="text"
                    placeholder="Buscar..."
                    className="w-full bg-transparent text-sm text-slate-700 outline-none placeholder:text-slate-400"
                />
            </div>
            <div className="flex items-center gap-3">
                <button className="grid size-10 place-items-center rounded-xl border border-slate-200 bg-white text-slate-500 transition hover:bg-primary-50 hover:text-primary-700">
                    <RiNotification3Line size={18} />
                </button>
                <button className="flex items-center gap-3 rounded-2xl border border-slate-200 bg-white px-3 py-2 shadow-sm transition hover:border-primary-200 hover:bg-primary-50">
                    <span className="grid size-9 place-items-center rounded-xl bg-primary-100 text-primary-700">
                        <RiUser3Line size={18} />
                    </span>
                    <span className="text-left leading-tight">
                        <span className="block text-sm font-semibold text-slate-800">Usuario</span>
                        <span className="block text-xs text-slate-500">Iniciar sesión</span>
                    </span>
                    <RiArrowDownSLine size={18} className="text-slate-400" />
                </button>
            </div>
        </header>
    )
}

export default TopBar;