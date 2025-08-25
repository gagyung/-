// src/contexts/BookmarkContext.jsx
import { createContext, useContext, useState } from "react";

const BookmarkContext = createContext();

export function BookmarkProvider({ children }) {
  const [bookmarks, setBookmarks] = useState([]);

  const addBookmark = (item) => {
    setBookmarks((prev) => [...prev, item]);
  };

  const removeBookmark = (id) => {
    setBookmarks((prev) => prev.filter((b) => b.id !== id));
  };

  return (
    <BookmarkContext.Provider value={{ bookmarks, addBookmark, removeBookmark }}>
      {children}
    </BookmarkContext.Provider>
  );
}

// ✅ 커스텀 훅 export
export function useBookmarks() {
  return useContext(BookmarkContext);
}
