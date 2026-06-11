import { useReducer } from "react";
import { NotesContext } from "./notes-context-value";
import { notesReducer } from "../reducers/notesReducer";

const NotesProvider = ({ children }) => {
  const initialState = {
    title: "",
    text: "",
    notes: [],
    archive: [],
    bin: [],
  };

  const [{ title, text, notes, archive, bin }, notesDispatch] = useReducer(
    notesReducer,
    initialState,
  );

  return (
    <NotesContext.Provider
      value={{ title, text, notes, archive, bin, notesDispatch }}
    >
      {children}
    </NotesContext.Provider>
  );
};

export { NotesProvider };
