import { Fragment } from "react";
import { Navbar } from "../../components/Navbar";
import { Sidebar } from "../../components/Sidebar";
import { useNotes } from "../../context/use-notes";
import { NotesCard } from "../../components/NotesCard";

export const Home = () => {
  const { title, text, notes, notesDispatch } = useNotes();

  const onTitleChange = (e) => {
    notesDispatch({
      type: "TITLE",
      payload: e.target.value,
    });
  };
  const onTextChange = (e) => {
    notesDispatch({
      type: "TEXT",
      payload: e.target.value,
    });
  };

  const onAddClick = () => {
    notesDispatch({
      type: "ADD_NOTE",
    });
    notesDispatch({
      type: "CLEAR_INPUT",
    });
  };

  const pinnedNotes = notes.filter(({ isPinned }) => isPinned);
  const otherNotes = notes.filter(({ isPinned }) => !isPinned);

  return (
    <Fragment>
      <Navbar />
      <main className="flex min-h-screen bg-slate-50">
        <Sidebar />
        <div className="flex flex-1 flex-col px-6 py-8 md:px-10">
          <section className="w-full max-w-md self-center">
            <div className="relative overflow-hidden rounded-lg border border-slate-200 bg-white shadow-sm">
              <input
                value={title}
                onChange={onTitleChange}
                className="w-full border-b border-slate-100 px-4 py-3 text-sm font-medium text-slate-800 placeholder:text-slate-400 focus:outline-none"
                placeholder="Enter Title"
              />
              <textarea
                value={text}
                onChange={onTextChange}
                className="h-32 w-full resize-none px-4 py-3 text-sm leading-6 text-slate-700 placeholder:text-slate-400 focus:outline-none"
                placeholder="Enter Note"
              ></textarea>
              <button
                type="button"
                disabled={title.trim().length === 0}
                onClick={onAddClick}
                className="absolute bottom-3 right-3 flex h-9 w-9 items-center justify-center rounded-full bg-amber-500 text-white shadow-sm transition-all hover:bg-amber-600 disabled:cursor-not-allowed disabled:bg-slate-300 disabled:shadow-none"
              >
                <span className="material-symbols-outlined">add</span>
              </button>
            </div>
          </section>

          <div className="mt-10 flex flex-col gap-8">
            {notes.length === 0 && (
              <div className="w-full max-w-md self-center rounded-lg border border-dashed border-slate-300 bg-white px-5 py-8 text-center shadow-sm">
                <p className="text-sm font-medium text-slate-700">
                  No notes yet
                </p>
                <p className="mt-1 text-sm text-slate-500">
                  Add your first note above.
                </p>
              </div>
            )}

            {pinnedNotes.length > 0 && (
              <section>
                <div className="mb-3 flex items-center gap-2">
                  <span className="material-symbols-outlined text-amber-500">
                    push_pin
                  </span>
                  <h3 className="text-base font-semibold text-slate-800">
                    Pinned Notes
                  </h3>
                  <span className="rounded-full bg-amber-100 px-2 py-0.5 text-xs font-medium text-amber-700">
                    {pinnedNotes.length}
                  </span>
                </div>
                <div className="flex flex-wrap gap-6">
                  {pinnedNotes.map(({ text, title, id, isPinned, isImportant }) => (
                    <NotesCard
                      key={id}
                      text={text}
                      title={title}
                      id={id}
                      isPinned={isPinned}
                      isImportant={isImportant}
                    />
                  ))}
                </div>
              </section>
            )}

            {otherNotes.length > 0 && (
              <section>
                <div className="mb-3 flex items-center gap-2">
                  <span className="material-symbols-outlined text-slate-500">
                    notes
                  </span>
                  <h3 className="text-base font-semibold text-slate-800">
                    Your Notes
                  </h3>
                  <span className="rounded-full bg-slate-200 px-2 py-0.5 text-xs font-medium text-slate-600">
                    {otherNotes.length}
                  </span>
                </div>
                <div className="flex flex-wrap gap-6">
                  {otherNotes.map(({ text, title, id, isPinned, isImportant }) => (
                    <NotesCard
                      key={id}
                      text={text}
                      title={title}
                      id={id}
                      isPinned={isPinned}
                      isImportant={isImportant}
                    />
                  ))}
                </div>
              </section>
            )}
          </div>
        </div>
      </main>
    </Fragment>
  );
};
