import React, { useMemo } from 'react';
import { useNavigate } from 'react-router-dom';
import { useBookmarks } from '../contexts/BookmarkContext';

export default function PolicyCard({
  id,
  title = '',
  description = '',
  category = ''
}) {
  const navigate = useNavigate();
  const { bookmarkedItems, toggleBookmark } = useBookmarks();

  const categoryText = useMemo(() => {
    if (Array.isArray(category)) return category.join(', ');
    if (typeof category === 'string') return category;
    return '';
  }, [category]);

  const isBookmarked = useMemo(() => {
    if (!id) return false;
    return bookmarkedItems?.some((b) => b.policy_id === id);
  }, [bookmarkedItems, id]);

  const handleCardClick = () => {
    if (!id) return;
    navigate(`/policy/${id}`);
  };

  const handleStarClick = (e) => {
    e.stopPropagation(); // 카드 클릭으로 디테일 이동 막기
    if (!id) return;
    toggleBookmark(id);
  };

  return (
    <div
      className={`card ${!id ? 'disabled' : ''}`}
      onClick={handleCardClick}
      style={{ opacity: id ? 1 : 0.6, cursor: id ? 'pointer' : 'not-allowed' }}
    >
      <div className="card-head">
        <div className="card-title-wrap">
          <strong>{title}</strong>
          <span className="badge">{categoryText}</span>
        </div>

        {/* ★ 상태에 따라 active 클래스 토글 */}
        <button
          className={`star ${isBookmarked ? 'active' : ''}`}
          onClick={handleStarClick}
          disabled={!id}
          aria-label="bookmark"
          title={isBookmarked ? '찜 해제' : '찜하기'}
        >
          {isBookmarked ? '★' : '☆'}
        </button>
      </div>

      <div style={{ fontSize: 12, color: '#8a8f9d', marginTop: 8 }}>
        {description}
      </div>
    </div>
  );
}
