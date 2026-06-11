import { useContext } from "react";
import { NotesContext } from "./notes-context-value";

export const useNotes = () => useContext(NotesContext);
