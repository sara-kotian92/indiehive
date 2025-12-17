import React from 'react';

const SkeletonCard = () => {
    return (
        <div className="skeleton-card">
            {/* Thumbnail */}
            <div className="skeleton-thumb"></div>

            <div className="skeleton-content">
                {/* Header */}
                <div className="skeleton-header">
                    <div className="skeleton-line title"></div>
                    <div className="skeleton-circle badge"></div>
                </div>

                {/* Tagline */}
                <div className="skeleton-line tagline"></div>
                <div className="skeleton-line tagline short"></div>

                {/* Meta */}
                <div className="skeleton-row meta">
                    <div className="skeleton-line meta-item"></div>
                    <div className="skeleton-line meta-item"></div>
                </div>

                {/* Funding Bar */}
                <div className="skeleton-bar"></div>

                {/* Needs */}
                <div className="skeleton-row needs">
                    <div className="skeleton-pill"></div>
                    <div className="skeleton-pill"></div>
                </div>
            </div>

            {/* Footer */}
            <div className="skeleton-footer">
                <div className="skeleton-row stats">
                    <div className="skeleton-circle small"></div>
                    <div className="skeleton-circle small"></div>
                    <div className="skeleton-circle small"></div>
                </div>
                <div className="skeleton-btn"></div>
            </div>

            <style jsx>{`
        .skeleton-card {
          background: #fff;
          border-radius: 16px;
          padding: 20px;
          border: 1px solid #E5E7EB;
          display: flex;
          flex-direction: column;
          gap: 16px;
          height: 480px; 
          overflow: hidden;
          position: relative;
        }

        /* Shimmer Effect */
        .skeleton-thumb, .skeleton-line, .skeleton-circle, .skeleton-btn, .skeleton-bar, .skeleton-pill {
          background: #F3F4F6;
          background: linear-gradient(90deg, #f0f0f0 25%, #e0e0e0 50%, #f0f0f0 75%);
          background-size: 200% 100%;
          animation: shimmer 1.5s infinite;
        }

        @keyframes shimmer {
          0% { background-position: 200% 0; }
          100% { background-position: -200% 0; }
        }

        .skeleton-thumb {
          width: 100%;
          height: 160px;
          border-radius: 8px;
          margin-bottom: -8px;
        }

        .skeleton-content {
          display: flex;
          flex-direction: column;
          gap: 12px;
          flex: 1;
        }

        .skeleton-header {
          display: flex;
          justify-content: space-between;
          align-items: center;
        }

        .skeleton-line.title {
          width: 60%;
          height: 24px;
          border-radius: 4px;
        }

        .skeleton-circle.badge {
          width: 40px;
          height: 20px;
          border-radius: 12px;
        }

        .skeleton-line.tagline {
          width: 100%;
          height: 16px;
          border-radius: 4px;
        }
        .skeleton-line.tagline.short {
          width: 80%;
        }

        .skeleton-row {
          display: flex;
          gap: 10px;
        }

        .skeleton-line.meta-item {
          width: 80px;
          height: 14px;
          border-radius: 4px;
        }

        .skeleton-bar {
          width: 100%;
          height: 30px; /* Funding area */
          border-radius: 6px;
        }

        .skeleton-pill {
          width: 60px;
          height: 20px;
          border-radius: 12px;
        }

        .skeleton-footer {
          display: flex;
          justify-content: space-between;
          align-items: center;
          margin-top: auto;
          padding-top: 16px;
          border-top: 1px solid #F3F4F6;
        }

        .skeleton-circle.small {
          width: 40px;
          height: 16px;
          border-radius: 4px;
        }

        .skeleton-btn {
          width: 100px;
          height: 32px;
          border-radius: 8px;
        }
      `}</style>
        </div>
    );
};

export default SkeletonCard;
