const TodaysDashboard = ()=>{
    return (
        <div className="panel flex min-h-56 flex-1 flex-col gap-4">
            <div className="flex items-center justify-between">
                <h2 className="text-lg font-semibold tracking-tight text-slate-800">Hoy</h2>
                <span className="rounded-full bg-primary-50 px-3 py-1 text-xs font-semibold text-primary-700">Dashboard</span>
            </div>
            <div className="grid gap-3 sm:grid-cols-2">
                <div className="rounded-2xl bg-slate-50 p-4">
                    <p className="text-xs font-medium uppercase tracking-wide text-slate-500">Clases</p>
                    <p className="mt-2 text-2xl font-bold text-slate-800">0</p>
                    <p className="mt-1 text-sm text-slate-500">Sin clases programadas.</p>
                </div>
                <div className="rounded-2xl bg-primary-50 p-4">
                    <p className="text-xs font-medium uppercase tracking-wide text-primary-700">Próximo evento</p>
                    <p className="mt-2 text-sm font-semibold text-slate-800">No hay eventos hoy</p>
                    <p className="mt-1 text-sm text-slate-500">Agrega un curso para comenzar.</p>
                </div>
            </div>
        </div>
    );
}

export default TodaysDashboard;