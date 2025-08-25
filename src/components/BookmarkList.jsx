// src/components/BookmarkList.jsx
import { useBookmarks } from "../contexts/BookmarkContext";

export default function BookmarkList() {
  const { bookmarks, removeBookmark } = useBookmarks();

  return (
    <div>
      <h2>내 북마크</h2>
      <ul>
        {bookmarks.map((b) => (
          <li key={b.id}>
            {b.title}
            <button onClick={() => removeBookmark(b.id)}>삭제</button>
          </li>
        ))}
      </ul>
    </div>
  );
}
