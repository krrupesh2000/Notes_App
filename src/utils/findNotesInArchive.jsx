export const findNotesInArchive = (archive, noteId) =>
  archive.some(({ id }) => id === noteId);
