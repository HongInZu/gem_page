import React, { useState } from 'react';
import { useParams, Link, useNavigate } from 'react-router-dom';
import { getGemById, formatPrice, categories } from '../../data/gems';
import './GemDetail.css';

const GemDetail: React.FC = () => {
  const { id } = useParams<{ id: string }>();
  const navigate = useNavigate();
  const [selectedImageIndex, setSelectedImageIndex] = useState(0);
  const [quantity, setQuantity] = useState(1);

  const gem = id ? getGemById(id) : undefined;

  if (!gem) {
    return (
      <main className="gem-detail-page">
        <div className="not-found">
          <span className="not-found-icon">💎</span>
          <h2 className="not-found-title">找不到此寶石</h2>
          <p className="not-found-text">您查看的寶石可能已售出或不存在</p>
          <Link to="/" className="back-btn">返回寶石列表</Link>
        </div>
      </main>
    );
  }

  const category = categories.find(c => c.id === gem.category);
  const discountPercent = gem.originalPrice
    ? Math.round(((gem.originalPrice - gem.price) / gem.originalPrice) * 100)
    : 0;

  const handleQuantityChange = (delta: number) => {
    const newQuantity = quantity + delta;
    if (newQuantity >= 1 && newQuantity <= gem.stock) {
      setQuantity(newQuantity);
    }
  };

  return (
    <main className="gem-detail-page">
      {/* Breadcrumb */}
      <nav className="breadcrumb">
        <div className="breadcrumb-container">
          <Link to="/" className="breadcrumb-link">首頁</Link>
          <span className="breadcrumb-separator">›</span>
          <Link to="/" className="breadcrumb-link">寶石</Link>
          <span className="breadcrumb-separator">›</span>
          <span className="breadcrumb-current">{gem.name}</span>
        </div>
      </nav>

      {/* Product Detail */}
      <section className="product-section">
        <div className="product-container">
          {/* Image Gallery */}
          <div className="gallery">
            <div className="gallery-main">
              <img
                src={gem.images[selectedImageIndex]}
                alt={gem.name}
                className="gallery-main-image"
              />
              {gem.isNew && <span className="detail-badge badge-new">NEW</span>}
              {gem.isSale && <span className="detail-badge badge-sale">-{discountPercent}%</span>}
            </div>
            {gem.images.length > 1 && (
              <div className="gallery-thumbnails">
                {gem.images.map((img, index) => (
                  <button
                    key={index}
                    className={`thumbnail-btn ${selectedImageIndex === index ? 'active' : ''}`}
                    onClick={() => setSelectedImageIndex(index)}
                  >
                    <img src={img} alt={`${gem.name} ${index + 1}`} />
                  </button>
                ))}
              </div>
            )}
          </div>

          {/* Product Info */}
          <div className="product-info">
            <div className="product-header">
              {category && (
                <span className="product-category">
                  {category.icon} {category.name}
                </span>
              )}
              <h1 className="product-name">{gem.name}</h1>
              <p className="product-name-en">{gem.nameEn}</p>
            </div>

            <div className="product-price-section">
              {gem.originalPrice && (
                <span className="product-original-price">
                  {formatPrice(gem.originalPrice)}
                </span>
              )}
              <span className="product-price">{formatPrice(gem.price)}</span>
              <span className="product-cert">{gem.certification} 認證</span>
            </div>

            <div className="product-description">
              <p>{gem.description}</p>
            </div>

            {/* Specifications */}
            <div className="product-specs">
              <h3 className="specs-title">詳細規格</h3>
              <div className="specs-grid">
                <div className="spec-row">
                  <span className="spec-label">克拉重量</span>
                  <span className="spec-value">{gem.carat} ct</span>
                </div>
                <div className="spec-row">
                  <span className="spec-label">切工</span>
                  <span className="spec-value">{gem.cut}</span>
                </div>
                <div className="spec-row">
                  <span className="spec-label">淨度</span>
                  <span className="spec-value">{gem.clarity}</span>
                </div>
                <div className="spec-row">
                  <span className="spec-label">顏色</span>
                  <span className="spec-value">{gem.color}</span>
                </div>
                {gem.colorGrade && (
                  <div className="spec-row">
                    <span className="spec-label">色彩等級</span>
                    <span className="spec-value">{gem.colorGrade}</span>
                  </div>
                )}
                <div className="spec-row">
                  <span className="spec-label">產地</span>
                  <span className="spec-value">{gem.origin}</span>
                </div>
                <div className="spec-row">
                  <span className="spec-label">認證機構</span>
                  <span className="spec-value">{gem.certification}</span>
                </div>
              </div>
            </div>

            {/* Features */}
            <div className="product-features">
              <h3 className="features-title">特色亮點</h3>
              <ul className="features-list">
                {gem.features.map((feature, index) => (
                  <li key={index} className="feature-item">
                    <span className="feature-icon">✓</span>
                    {feature}
                  </li>
                ))}
              </ul>
            </div>

            {/* Purchase Section */}
            <div className="purchase-section">
              <div className="stock-info">
                <span className={`stock-status ${gem.stock > 0 ? 'in-stock' : 'out-stock'}`}>
                  {gem.stock > 0 ? `庫存: ${gem.stock} 件` : '已售罄'}
                </span>
              </div>

              {gem.stock > 0 && (
                <div className="quantity-selector">
                  <span className="quantity-label">數量</span>
                  <div className="quantity-controls">
                    <button
                      className="quantity-btn"
                      onClick={() => handleQuantityChange(-1)}
                      disabled={quantity <= 1}
                    >
                      −
                    </button>
                    <span className="quantity-value">{quantity}</span>
                    <button
                      className="quantity-btn"
                      onClick={() => handleQuantityChange(1)}
                      disabled={quantity >= gem.stock}
                    >
                      +
                    </button>
                  </div>
                </div>
              )}

              <div className="purchase-buttons">
                <button
                  className="btn-add-cart"
                  disabled={gem.stock === 0}
                >
                  加入購物車
                </button>
                <button
                  className="btn-buy-now"
                  disabled={gem.stock === 0}
                >
                  立即購買
                </button>
              </div>
            </div>

            {/* Trust Badges */}
            <div className="trust-badges">
              <div className="trust-item">
                <span className="trust-icon">🔒</span>
                <span className="trust-text">安全交易</span>
              </div>
              <div className="trust-item">
                <span className="trust-icon">📦</span>
                <span className="trust-text">保險運送</span>
              </div>
              <div className="trust-item">
                <span className="trust-icon">📜</span>
                <span className="trust-text">原廠證書</span>
              </div>
              <div className="trust-item">
                <span className="trust-icon">💎</span>
                <span className="trust-text">終身保養</span>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Back Button */}
      <div className="back-section">
        <button className="back-link" onClick={() => navigate('/')}>
          ← 返回寶石列表
        </button>
      </div>
    </main>
  );
};

export default GemDetail;
