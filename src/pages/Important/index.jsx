import { Fragment } from "react";
import { Navbar } from "../../components/Navbar";
import { Sidebar } from "../../components/Sidebar";
import { NotesCard } from "../../components/NotesCard";
import { useNotes } from "../../context/use-notes";

export const Important = () => {
  const { notes, archive } = useNotes();
  const importantNotes = [...notes, ...archive].filter(
    ({ isImportant }) => isImportant,
  );

  return (
    <Fragment>
      <Navbar />
      <main className="flex">
        <Sidebar />
        <div className="w-screen px-8 py-7">
          <h2 className="mb-5 text-lg font-semibold text-slate-700">
            Important
          </h2>
          <div className="flex flex-wrap items-start content-start gap-6">
            {importantNotes.length > 0 ? (
              importantNotes.map(({ id, title, text, isPinned, isImportant }) => (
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
              <p className="text-sm text-slate-500">No important notes.</p>
            )}
          </div>
        </div>
      </main>
    </Fragment>
  );
};
