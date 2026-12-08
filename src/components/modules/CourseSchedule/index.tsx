import EventDetails from "./EventDetails";
import TodaysDashboard from "./TodaysDashborad";

const CourseSchedule = ()=>{
    return (
        <section className="grid flex-1 gap-6 xl:grid-cols-2">
            <div className="flex min-w-0 flex-1 flex-col gap-5">
                <div>
                    <p className="text-sm font-medium text-primary-600">Panel principal</p>
                    <h1 className="text-3xl font-bold tracking-tight text-slate-900">Horario de cursos</h1>
                    <p className="mt-1 text-sm text-slate-500">Organiza tu jornada y revisa los detalles de cada evento.</p>
                </div>
                <TodaysDashboard />
            </div>
            <EventDetails />
        </section>
    )
}

export default CourseSchedule;