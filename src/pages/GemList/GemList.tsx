import React, { useState, useMemo } from 'react';
import { GemCategory, SortOption } from '../../types/gem';
import { gems, getGemsByCategory } from '../../data/gems';
import Filter from '../../components/Filter/Filter';
import GemCard from '../../components/GemCard/GemCard';
import './GemList.css';

const GemList: React.FC = () => {
  const [selectedCategory, setSelectedCategory] = useState<GemCategory | 'all'>('all');
  const [sortOption, setSortOption] = useState<SortOption>('newest');

  const filteredAndSortedGems = useMemo(() => {
    let result = getGemsByCategory(selectedCategory);

    switch (sortOption) {
      case 'price-asc':
        result = [...result].sort((a, b) => a.price - b.price);
        break;
      case 'price-desc':
        result = [...result].sort((a, b) => b.price - a.price);
        break;
      case 'carat-asc':
        result = [...result].sort((a, b) => a.carat - b.carat);
        break;
      case 'carat-desc':
        result = [...result].sort((a, b) => b.carat - a.carat);
        break;
      case 'newest':
      default:
        result = [...result].sort((a, b) => {
          if (a.isNew && !b.isNew) return -1;
          if (!a.isNew && b.isNew) return 1;
          return 0;
        });
        break;
    }

    return result;
  }, [selectedCategory, sortOption]);

  return (
    <main className="gem-list-page">
      {/* Hero Section */}
      <section className="hero-section">
        <div className="hero-content">
          <h1 className="hero-title">
            <span className="hero-title-en">Exquisite Gems</span>
            <span className="hero-title-zh">精選寶石系列</span>
          </h1>
          <p className="hero-description">
            探索來自世界各地的稀有寶石，每一顆都經過嚴格鑑定，展現大自然最璀璨的藝術。
          </p>
        </div>
        <div className="hero-decoration">
          <div className="decoration-line"></div>
          <span className="decoration-icon">◇</span>
          <div className="decoration-line"></div>
        </div>
      </section>

      {/* Filter Section */}
      <Filter
        selectedCategory={selectedCategory}
        sortOption={sortOption}
        onCategoryChange={setSelectedCategory}
        onSortChange={setSortOption}
        totalCount={filteredAndSortedGems.length}
      />

      {/* Gems Grid */}
      <section className="gems-section">
        <div className="gems-container">
          {filteredAndSortedGems.length > 0 ? (
            <div className="gems-grid">
              {filteredAndSortedGems.map((gem) => (
                <GemCard key={gem.id} gem={gem} />
              ))}
            </div>
          ) : (
            <div className="no-results">
              <span className="no-results-icon">💎</span>
              <h3 className="no-results-title">暫無符合條件的寶石</h3>
              <p className="no-results-text">請嘗試調整篩選條件</p>
            </div>
          )}
        </div>
      </section>

      {/* Featured Section */}
      <section className="featured-section">
        <div className="featured-container">
          <div className="featured-content">
            <h2 className="featured-title">
              <span className="featured-title-en">Why Choose Us</span>
              <span className="featured-title-zh">為何選擇我們</span>
            </h2>
            <div className="featured-grid">
              <div className="featured-item">
                <div className="featured-icon">🏆</div>
                <h3 className="featured-item-title">國際認證</h3>
                <p className="featured-item-text">所有寶石均附有 GIA、GRS 等國際權威機構認證</p>
              </div>
              <div className="featured-item">
                <div className="featured-icon">🌍</div>
                <h3 className="featured-item-title">頂級產地</h3>
                <p className="featured-item-text">直接從緬甸、斯里蘭卡、哥倫比亞等知名產地採購</p>
              </div>
              <div className="featured-item">
                <div className="featured-icon">✨</div>
                <h3 className="featured-item-title">專業鑑定</h3>
                <p className="featured-item-text">資深寶石學家團隊嚴格把關每一顆寶石品質</p>
              </div>
              <div className="featured-item">
                <div className="featured-icon">🛡️</div>
                <h3 className="featured-item-title">終身保障</h3>
                <p className="featured-item-text">提供完善的售後服務與終身保養承諾</p>
              </div>
            </div>
          </div>
        </div>
      </section>
    </main>
  );
};

export default GemList;
