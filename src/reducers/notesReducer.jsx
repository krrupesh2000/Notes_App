import { v4 as uuid } from "uuid";

export const notesReducer = (state, { type, payload }) => {
  switch (type) {
    case "TITLE":
      return {
        ...state,
        title: payload,
      };
    case "TEXT":
      return {
        ...state,
        text: payload,
      };
    case "ADD_NOTE":
      return {
        ...state,
        notes: [
          ...state.notes,
          {
            text: state.text,
            title: state.title,
            id: uuid(),
            isPinned: false,
            isImportant: false,
          },
        ],
      };
    case "CLEAR_INPUT":
      return {
        ...state,
        title: "",
        text: "",
      };
    case "PIN":
      return {
        ...state,
        notes: state.notes.map((note) =>
          note.id === payload.id ? { ...note, isPinned: true } : note,
        ),
      };
    case "UNPIN":
      return {
        ...state,
        notes: state.notes.map((note) =>
          note.id === payload.id ? { ...note, isPinned: false } : note,
        ),
      };
    case "ADD_TO_ARCHIVE":
      if (!state.notes.some(({ id }) => id === payload.id)) {
        return state;
      }

      return {
        ...state,
        archive: [
          ...state.archive,
          state.notes.find(({ id }) => id === payload.id),
        ],
        notes: state.notes.filter(({ id }) => id !== payload.id),
      };
    case "REMOVE_FROM_ARCHIVE":
      if (!state.archive.some(({ id }) => id === payload.id)) {
        return state;
      }

      return {
        ...state,
        notes: [
          ...state.notes,
          state.archive.find(({ id }) => id === payload.id),
        ],
        archive: state.archive.filter(({ id }) => id !== payload.id),
      };
    case "TOGGLE_IMPORTANT":
      return {
        ...state,
        notes: state.notes.map((note) =>
          note.id === payload.id
            ? { ...note, isImportant: !note.isImportant }
            : note,
        ),
        archive: state.archive.map((note) =>
          note.id === payload.id
            ? { ...note, isImportant: !note.isImportant }
            : note,
        ),
      };
    case "MOVE_TO_BIN": {
      const deletedNote = [...state.notes, ...state.archive].find(
        ({ id }) => id === payload.id,
      );
      const wasArchived = state.archive.some(({ id }) => id === payload.id);

      if (!deletedNote) {
        return state;
      }

      return {
        ...state,
        notes: state.notes.filter(({ id }) => id !== payload.id),
        archive: state.archive.filter(({ id }) => id !== payload.id),
        bin: [...state.bin, { ...deletedNote, wasArchived }],
      };
    }
    case "RESTORE_FROM_BIN": {
      const restoredNote = state.bin.find(({ id }) => id === payload.id);

      if (!restoredNote) {
        return state;
      }

      const { wasArchived, ...note } = restoredNote;

      return {
        ...state,
        notes: wasArchived ? state.notes : [...state.notes, note],
        archive: wasArchived ? [...state.archive, note] : state.archive,
        bin: state.bin.filter(({ id }) => id !== payload.id),
      };
    }
    case "DELETE_FOREVER":
      return {
        ...state,
        bin: state.bin.filter(({ id }) => id !== payload.id),
      };
    default:
      return state;
  }
};
