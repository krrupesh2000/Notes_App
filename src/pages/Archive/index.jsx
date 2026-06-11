import { Fragment } from "react";
import { Navbar } from "../../components/Navbar";
import { Sidebar } from "../../components/Sidebar";
import { useNotes } from "../../context/use-notes";
import { NotesCard } from "../../components/NotesCard";

export const Archive = () => {
  const { archive } = useNotes();

  return (
    <Fragment>
      <Navbar />
      <main className="flex">
        <Sidebar />
        <div className="w-screen px-8 py-7">
          <h2 className="mb-5 text-lg font-semibold text-slate-700">
            Archive
          </h2>
          <div className="flex flex-wrap items-start content-start gap-6">
            {archive.length > 0 ? (
              archive.map(({ id, title, text, isPinned, isImportant }) => (
                <NotesCard
                  key={id}
                  id={id}
                  title={title}
                  text={text}
                  isPinned={isPinned}
                  isImportant={isImportant}
                />
              ))
            ) : (
              <p className="text-sm text-slate-500">No archived notes.</p>
            )}
          </div>
        </div>
      </main>
    </Fragment>
  );
};
