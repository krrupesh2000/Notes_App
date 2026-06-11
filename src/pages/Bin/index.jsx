import { Fragment } from "react";
import { Navbar } from "../../components/Navbar";
import { Sidebar } from "../../components/Sidebar";
import { NotesCard } from "../../components/NotesCard";
import { useNotes } from "../../context/use-notes";

export const Bin = () => {
  const { bin } = useNotes();

  return (
    <Fragment>
      <Navbar />
      <main className="flex">
        <Sidebar />
        <div className="w-screen px-8 py-7">
          <h2 className="mb-5 text-lg font-semibold text-slate-700">Bin</h2>
          <div className="flex flex-wrap items-start content-start gap-6">
            {bin.length > 0 ? (
              bin.map(({ id, title, text, isPinned, isImportant }) => (
                <NotesCard
                  key={id}
                  id={id}
                  title={title}
                  text={text}
                  isPinned={isPinned}
                  isImportant={isImportant}
                  isInBin
                />
              ))
            ) : (
              <p className="text-sm text-slate-500">Bin is empty.</p>
            )}
          </div>
        </div>
      </main>
    </Fragment>
  );
};
