import { useNotes } from "../../context/use-notes";
import { findNotesInArchive } from "../../utils/findNotesInArchive";

export const NotesCard = ({
  id,
  title,
  text,
  isPinned,
  isImportant,
  isInBin = false,
}) => {
  const { notesDispatch, archive } = useNotes();

  const isNotesInArchive = findNotesInArchive(archive, id);
  const iconClass =
    "material-symbols-outlined text-slate-500 hover:text-slate-900";
  const activeIconClass =
    "material-symbols-outlined material-symbols-filled text-amber-500";

  const onPinClick = (id) => {
    !isPinned
      ? notesDispatch({
          type: "PIN",
          payload: { id },
        })
      : notesDispatch({
          type: "UNPIN",
          payload: { id },
        });
  };

  const onArchiveClick = (id) => {
    !isNotesInArchive
      ? notesDispatch({
          type: "ADD_TO_ARCHIVE",
          payload: { id },
        })
      : notesDispatch({
          type: "REMOVE_FROM_ARCHIVE",
          payload: { id },
        });
  };

  const onImportantClick = (id) => {
    notesDispatch({
      type: "TOGGLE_IMPORTANT",
      payload: { id },
    });
  };

  const onDeleteClick = (id) => {
    notesDispatch({
      type: isInBin ? "DELETE_FOREVER" : "MOVE_TO_BIN",
      payload: { id },
    });
  };

  const onRestoreClick = (id) => {
    notesDispatch({
      type: "RESTORE_FROM_BIN",
      payload: { id },
    });
  };

  return (
    <div
      className="w-56 self-start rounded-md border border-slate-200 bg-white p-3 shadow-sm"
      key={id}
    >
      <div className="flex justify-between gap-2 border-b border-slate-200 pb-2">
        <p className="font-medium text-slate-800">{title}</p>
        {!isInBin && (
          <div className="flex items-center gap-1">
            <button
              type="button"
              aria-label={
                isImportant ? "Remove from important" : "Mark important"
              }
              title={isImportant ? "Remove from important" : "Mark important"}
              onClick={() => onImportantClick(id)}
            >
              <span className={isImportant ? activeIconClass : iconClass}>
                star
              </span>
            </button>
            {!isNotesInArchive && (
              <button
                type="button"
                aria-label={isPinned ? "Unpin note" : "Pin note"}
                title={isPinned ? "Unpin note" : "Pin note"}
                onClick={() => onPinClick(id)}
              >
                <span className={isPinned ? activeIconClass : iconClass}>
                  push_pin
                </span>
              </button>
            )}
          </div>
        )}
      </div>
      <div className="flex flex-col pt-2">
        <p className="text-sm leading-6 text-slate-600">{text}</p>
        <div className="ml-auto flex items-center gap-1">
          {!isInBin ? (
            <button
              type="button"
              aria-label={isNotesInArchive ? "Unarchive note" : "Archive note"}
              title={isNotesInArchive ? "Unarchive note" : "Archive note"}
              onClick={() => onArchiveClick(id)}
            >
              <span className={isNotesInArchive ? activeIconClass : iconClass}>
                archive
              </span>
            </button>
          ) : (
            <button
              type="button"
              aria-label="Restore note"
              title="Restore note"
              onClick={() => onRestoreClick(id)}
            >
              <span className={iconClass}>restore_from_trash</span>
            </button>
          )}
          <button
            type="button"
            aria-label={isInBin ? "Delete forever" : "Move to bin"}
            title={isInBin ? "Delete forever" : "Move to bin"}
            onClick={() => onDeleteClick(id)}
          >
            <span className={iconClass}>{isInBin ? "delete_forever" : "delete"}</span>
          </button>
        </div>
      </div>
    </div>
  );
};
