import { useState, useEffect } from 'react';
import { Link, useParams, useMatch, useNavigate } from 'react-router';
import { getCourses, getCoursesById, saveCourse, type Courses, type CoursesArray } from "./courseStore";



export const CoursesList = ()=>{
 const [searchValue, setSearchValue] = useState<string>("");
 const [filteredList, setFilterList] = useState<CoursesArray>(getCourses());

 useEffect(
    ()=>{
        if (/^\s*$/.test(searchValue)) {
            setFilterList(getCourses());
        } else {
            setFilterList(
                getCourses().filter(
                    (crs)=>{
                        return crs.name.toLowerCase().includes(searchValue.trim().toLowerCase()) ||
                            crs.id.toLowerCase().includes(searchValue.trim().toLowerCase());
                    }
                )
            );
        }
    },
    [searchValue]
 );

 return (
    <section className="panel flex flex-1 flex-col gap-5">
        <div className="flex flex-wrap items-center justify-between gap-4">
            <div>
                <p className="text-sm font-medium text-primary-600">Gestión</p>
                <h2 className="text-2xl font-bold tracking-tight text-slate-900">Cursos</h2>
                <p className="mt-1 text-sm text-slate-500">Busca y administra los cursos registrados.</p>
            </div>
            <Link to="/courses/new" className="inline-flex items-center rounded-xl bg-primary-600 px-4 py-2.5 text-sm font-semibold text-white shadow-sm transition hover:bg-primary-700">
                + Nuevo curso
            </Link>
        </div>

        <div className="max-w-md">
            <label className="mb-1.5 block text-sm font-medium text-slate-700">Buscar</label>
            <input
                className="w-full rounded-xl border border-slate-200 bg-slate-50 px-4 py-2.5 text-sm text-slate-700 outline-none transition focus:border-primary-400 focus:bg-white focus:ring-2 focus:ring-primary-100"
                name="searchBtn"
                placeholder="Buscar por nombre o ID..."
                value={searchValue}
                onChange={(e)=>setSearchValue(e.target.value)}
            />
        </div>

        <div className="overflow-hidden rounded-2xl border border-slate-200">
            <div className="grid grid-cols-[120px_1fr_120px] gap-4 bg-slate-50 px-4 py-3 text-sm font-semibold text-slate-600">
                <div>ID</div>
                <div>Curso</div>
                <div>Créditos</div>
            </div>
            {filteredList.length === 0 ? (
                <div className="px-4 py-8 text-center text-sm text-slate-500">No se encontraron cursos.</div>
            ) : (
                filteredList.map((crs) => (
                    <div key={crs.id} className="grid grid-cols-[120px_1fr_120px] gap-4 border-t border-slate-100 px-4 py-3 text-sm text-slate-700 transition hover:bg-slate-50">
                        <div className="font-medium text-slate-500">{crs.id}</div>
                        <Link to={`/courses/dsp/${crs.id}`} className="font-medium text-primary-700 hover:underline">{crs.name}</Link>
                        <div>{crs.creditos}</div>
                    </div>
                ))
            )}
        </div>
    </section>
 )
}

export const CourseForm = ()=>{
    const {
        mode,
        id
    } = useParams();
    const isNew = useMatch("/courses/new");

    const [crsid, setCrsId] = useState<string>("");
    const [crsName, setCrsName] = useState<string>("");
    const [crsCredits, setCrsCredits] = useState<number>(3);

    const navTo = useNavigate();

    useEffect(
            ()=>{
                if(id && mode){
                    const crs = getCoursesById(id);
                    if (crs) {
                        setCrsId(crs.id);
                        setCrsName(crs.name);
                        setCrsCredits(crs.creditos);
                    }
                }

            }
        ,
        [id, mode]
    );

    const readOnly = mode === "dsp" || mode === "del";

return (
    <section className="panel max-w-xl flex flex-col gap-4">
        <div className="flex items-center justify-between gap-3">
            <h2 className="text-xl font-semibold text-slate-800">{isNew ? "Nuevo curso" : "Curso"}</h2>
            <button onClick={() => navTo("/courses")} className="text-sm text-primary-700 hover:underline">Volver</button>
        </div>

        <div className="grid gap-3">
            <div>
                <label htmlFor='id' className="mb-1 block text-sm text-slate-700">ID</label>
                <input type="text" value={crsid} onChange={(e)=>setCrsId(e.target.value)}
                    readOnly={!isNew}
                    id="id"
                    className="w-full rounded-lg border border-slate-300 px-3 py-2 text-sm outline-none focus:border-primary-400"/>
            </div>
            <div>
                <label htmlFor='name' className="mb-1 block text-sm text-slate-700">Nombre</label>
                <input type="text" value={crsName} onChange={(e)=>setCrsName(e.target.value)}
                    readOnly={readOnly}
                    id="name"
                    className="w-full rounded-lg border border-slate-300 px-3 py-2 text-sm outline-none focus:border-primary-400"/>
            </div>
            <div>
                <label htmlFor='creditos' className="mb-1 block text-sm text-slate-700">Créditos</label>
                <input type="number" value={crsCredits} onChange={(e)=>setCrsCredits(Number(e.target.value))}
                    readOnly={readOnly}
                    id="creditos"
                    className="w-full rounded-lg border border-slate-300 px-3 py-2 text-sm outline-none focus:border-primary-400"/>
            </div>
        </div>

        {(isNew || mode === "upd") && (
            <div>
                <button onClick={(e)=>{
                    e.preventDefault();
                    e.stopPropagation();
                    const updCrs : Courses = {
                        id: crsid,
                        name: crsName,
                        creditos: crsCredits
                    }
                    saveCourse(updCrs);
                    navTo("/courses");
                }} className="rounded-lg bg-primary-600 px-4 py-2 text-sm font-medium text-white hover:bg-primary-700">
                    Guardar
                </button>
            </div>
        )}
    </section>
)
}