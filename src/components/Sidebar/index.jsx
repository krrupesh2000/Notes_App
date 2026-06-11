import { NavLink } from "react-router-dom";

export const Sidebar = () => {
  const getStyles = ({ isActive }) => {
    return isActive
      ? "flex items-center gap-2 rounded-md bg-amber-100 px-3 py-2 text-amber-900"
      : "flex items-center gap-2 rounded-md px-3 py-2 text-slate-600 transition-all hover:bg-slate-100 hover:text-slate-900";
  };

  return (
    <aside className="flex h-screen w-40 flex-col gap-2 border-r border-slate-200 bg-white p-4 text-sm">
      <NavLink className={getStyles} to="/">
        <span className="material-symbols-outlined">home</span>
        <span> Home</span>
      </NavLink>
      <NavLink className={getStyles} to="/archive">
        <span className="material-symbols-outlined">archive</span>
        <span> Archive</span>
      </NavLink>
      <NavLink className={getStyles} to="/important">
        <span className="material-symbols-outlined">star</span>
        <span> Important</span>
      </NavLink>
      <NavLink className={getStyles} to="/bin">
        <span className="material-symbols-outlined">delete</span>
        <span> Bin</span>
      </NavLink>
    </aside>
  );
};
