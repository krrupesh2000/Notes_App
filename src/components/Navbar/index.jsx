import logo from "../../assets/notes app.png";

export const Navbar = () => {
  return (
    <header className="flex items-center gap-4 border-b border-slate-200 bg-white px-5 py-3">
      <div className="h-11 w-11">
        <img className="h-full w-full" src={logo} alt="Note It Logo" />
      </div>
      <h1 className="text-2xl font-semibold text-slate-800">Note It</h1>
    </header>
  );
};
