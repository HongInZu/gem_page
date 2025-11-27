import React from 'react';
import { Link } from 'react-router-dom';
import { Gem } from '../../types/gem';
import { formatPrice } from '../../data/gems';
import './GemCard.css';

interface GemCardProps {
  gem: Gem;
}

const GemCard: React.FC<GemCardProps> = ({ gem }) => {
  return (
    <Link to={`/gem/${gem.id}`} className="gem-card">
      <div className="gem-card-image-wrapper">
        <img
          src={gem.imageUrl}
          alt={gem.name}
          className="gem-card-image"
          loading="lazy"
        />
        <div className="gem-card-overlay">
          <span className="view-detail">查看詳情</span>
        </div>
        {gem.isNew && <span className="badge badge-new">NEW</span>}
        {gem.isSale && <span className="badge badge-sale">SALE</span>}
      </div>

      <div className="gem-card-content">
        <div className="gem-card-header">
          <h3 className="gem-card-name">{gem.name}</h3>
          <p className="gem-card-name-en">{gem.nameEn}</p>
        </div>

        <div className="gem-card-specs">
          <div className="spec-item">
            <span className="spec-label">克拉</span>
            <span className="spec-value">{gem.carat} ct</span>
          </div>
          <div className="spec-item">
            <span className="spec-label">淨度</span>
            <span className="spec-value">{gem.clarity}</span>
          </div>
          <div className="spec-item">
            <span className="spec-label">產地</span>
            <span className="spec-value">{gem.origin}</span>
          </div>
        </div>

        <div className="gem-card-footer">
          <div className="gem-card-price">
            {gem.originalPrice && (
              <span className="original-price">{formatPrice(gem.originalPrice)}</span>
            )}
            <span className="current-price">{formatPrice(gem.price)}</span>
          </div>
          <div className="gem-card-cert">
            <span className="cert-badge">{gem.certification}</span>
          </div>
        </div>
      </div>
    </Link>
  );
};

export default GemCard;
