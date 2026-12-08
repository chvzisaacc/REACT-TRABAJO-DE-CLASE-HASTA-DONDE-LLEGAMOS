import { RiHome2Line, RiFileAddLine, RiAddCircleLine, RiSettings3Line } from "react-icons/ri";
import { NavLink } from 'react-router';

const SideBar = ()=>{
    return (
        <section className="sidebar">
            <NavLink to="/" className={({ isActive }) => `sidebar-link${isActive ? " active" : ""}`}>
                <RiHome2Line size={28}/>
            </NavLink>
            <NavLink to="/courses" className={({ isActive }) => `sidebar-link${isActive ? " active" : ""}`}>
                <RiFileAddLine size={28} />
            </NavLink>
            <NavLink to="/courses/new" className={({ isActive }) => `sidebar-link${isActive ? " active" : ""}`}>
                <RiAddCircleLine size={28} />
            </NavLink>
            <div className="sidebar-link">
                <RiSettings3Line size={28} />
            </div>
        </section>
    )
}

export default SideBar;