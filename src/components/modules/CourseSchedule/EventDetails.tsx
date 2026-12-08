const EventDetails = ()=>{
    return (
        <div className="panel flex min-h-56 flex-1 flex-col gap-4">
            <div className="flex items-center justify-between">
                <h2 className="text-lg font-semibold tracking-tight text-slate-800">Detalle del evento</h2>
                <span className="rounded-full bg-secondary-50 px-3 py-1 text-xs font-semibold text-secondary-800">Info</span>
            </div>
            <div className="flex flex-1 flex-col items-center justify-center rounded-2xl border border-dashed border-slate-200 bg-slate-50 p-8 text-center">
                <p className="text-sm font-medium text-slate-700">No hay un evento seleccionado</p>
                <p className="mt-1 text-sm text-slate-500">Selecciona un curso o evento para ver sus detalles aquí.</p>
            </div>
        </div>
    );
}

export default EventDetails;