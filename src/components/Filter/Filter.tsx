import React from 'react';
import { GemCategory, SortOption } from '../../types/gem';
import { categories } from '../../data/gems';
import './Filter.css';

interface FilterProps {
  selectedCategory: GemCategory | 'all';
  sortOption: SortOption;
  onCategoryChange: (category: GemCategory | 'all') => void;
  onSortChange: (sort: SortOption) => void;
  totalCount: number;
}

const sortOptions: { value: SortOption; label: string }[] = [
  { value: 'newest', label: '最新上架' },
  { value: 'price-asc', label: '價格：低至高' },
  { value: 'price-desc', label: '價格：高至低' },
  { value: 'carat-asc', label: '克拉：小至大' },
  { value: 'carat-desc', label: '克拉：大至小' },
];

const Filter: React.FC<FilterProps> = ({
  selectedCategory,
  sortOption,
  onCategoryChange,
  onSortChange,
  totalCount,
}) => {
  return (
    <div className="filter-section">
      <div className="filter-container">
        {/* Category Filter */}
        <div className="category-filter">
          <h3 className="filter-title">寶石類別</h3>
          <div className="category-grid">
            <button
              className={`category-btn ${selectedCategory === 'all' ? 'active' : ''}`}
              onClick={() => onCategoryChange('all')}
            >
              <span className="category-icon">✨</span>
              <span className="category-name">全部</span>
              <span className="category-name-en">All</span>
            </button>
            {categories.map((cat) => (
              <button
                key={cat.id}
                className={`category-btn ${selectedCategory === cat.id ? 'active' : ''}`}
                onClick={() => onCategoryChange(cat.id)}
              >
                <span className="category-icon">{cat.icon}</span>
                <span className="category-name">{cat.name}</span>
                <span className="category-name-en">{cat.nameEn}</span>
              </button>
            ))}
          </div>
        </div>

        {/* Sort & Results Info */}
        <div className="filter-toolbar">
          <div className="results-info">
            <span className="results-count">{totalCount}</span>
            <span className="results-label">件商品</span>
          </div>

          <div className="sort-wrapper">
            <label htmlFor="sort-select" className="sort-label">排序方式</label>
            <select
              id="sort-select"
              className="sort-select"
              value={sortOption}
              onChange={(e) => onSortChange(e.target.value as SortOption)}
            >
              {sortOptions.map((opt) => (
                <option key={opt.value} value={opt.value}>
                  {opt.label}
                </option>
              ))}
            </select>
          </div>

          {selectedCategory !== 'all' && (
            <button
              className="clear-filter-btn"
              onClick={() => onCategoryChange('all')}
            >
              清除篩選
            </button>
          )}
        </div>
      </div>
    </div>
  );
};

export default Filter;
