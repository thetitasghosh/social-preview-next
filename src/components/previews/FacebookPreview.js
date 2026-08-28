"use client";

import React from "react";
import { 
  ThumbsUp, Heart, MessageSquare, Send, Users, MoreHorizontal, 
  BadgeCheck, Download, Sun, Moon 
} from "lucide-react";

export default function FacebookPreview({
  profileAvatar,
  profileName,
  showVerified,
  postText,
  uploadedImages,
  likes,
  comments,
  reposts,
  isLiked,
  onToggleLike,
  cardTheme,
  onToggleTheme,
  exportCard,
  clampEnabled,
  clampLimit,
  isExpanded,
  onToggleExpand,
  formatNumber,
  formatNumberCommas
}) {
  const renderTextContent = () => {
    const defaultText = "Check out how this post looks on Facebook. Bring rich layouts, multiple images, and engaging captions together!";
    const text = postText.trim() === "" ? defaultText : postText;

    if (!clampEnabled || text.length <= clampLimit || isExpanded) {
      return (
        <span>
          <span dangerouslySetInnerHTML={{ __html: text.replace(/\n/g, "<br>") }} />
          {clampEnabled && text.length > clampLimit && isExpanded && (
            <>
              {" "}
              <span 
                className="see-more-link" 
                onClick={() => onToggleExpand(false)}
              >
                see less
              </span>
            </>
          )}
        </span>
      );
    }

    return (
      <>
        <span dangerouslySetInnerHTML={{ __html: text.slice(0, clampLimit).replace(/\n/g, "<br>") }} />
        ...{" "}
        <span 
          className="see-more-link" 
          onClick={() => onToggleExpand(true)}
        >
          see more
        </span>
      </>
    );
  };

  const getLikesCount = () => {
    const baseLikes = likes + (isLiked ? 1 : 0);
    return formatNumberCommas(baseLikes);
  };

  const renderGridImages = () => {
    const count = uploadedImages.length;
    if (count === 0) return null;

    if (count === 1) {
      return (
        <div className="fb-collage-grid fb-grid-1">
          <img src={uploadedImages[0]} className="fb-collage-img" alt="FB Media" />
        </div>
      );
    }
    if (count === 2) {
      return (
        <div className="fb-collage-grid fb-grid-2">
          <img src={uploadedImages[0]} className="fb-collage-img" alt="FB Media" />
          <img src={uploadedImages[1]} className="fb-collage-img" alt="FB Media" />
        </div>
      );
    }
    if (count === 3) {
      return (
        <div className="fb-collage-grid fb-grid-3">
          <img src={uploadedImages[0]} className="fb-collage-img" alt="FB Media" />
          <img src={uploadedImages[1]} className="fb-collage-img" alt="FB Media" />
          <img src={uploadedImages[2]} className="fb-collage-img" alt="FB Media" />
        </div>
      );
    }
    if (count === 4) {
      return (
        <div className="fb-collage-grid fb-grid-4">
          <img src={uploadedImages[0]} className="fb-collage-img" alt="FB Media" />
          <img src={uploadedImages[1]} className="fb-collage-img" alt="FB Media" />
          <img src={uploadedImages[2]} className="fb-collage-img" alt="FB Media" />
          <img src={uploadedImages[3]} className="fb-collage-img" alt="FB Media" />
        </div>
      );
    }
    return (
      <div className="fb-collage-grid fb-grid-5">
        <img src={uploadedImages[0]} className="fb-collage-img" alt="FB Media" />
        <img src={uploadedImages[1]} className="fb-collage-img" alt="FB Media" />
        <img src={uploadedImages[2]} className="fb-collage-img" alt="FB Media" />
        <img src={uploadedImages[3]} className="fb-collage-img" alt="FB Media" />
        {count === 5 ? (
          <img src={uploadedImages[4]} className="fb-collage-img" alt="FB Media" />
        ) : (
          <div className="fb-more-overlay">
            <img src={uploadedImages[4]} className="fb-collage-img" alt="FB Media" />
            <div className="fb-more-overlay-text">+{count - 4}</div>
          </div>
        )}
      </div>
    );
  };

  return (
    <div className="preview-card-wrapper" data-platform="facebook">
      <div className="preview-card-header-actions">
        <span className="platform-badge facebook-badge">Facebook</span>
        <div className="card-controls">
          <button onClick={onToggleTheme}>
            {cardTheme === "light" ? <Moon size={14} /> : <Sun size={14} />}
          </button>
          <button onClick={() => exportCard("facebook", "facebook-capture-target")}>
            <Download size={14} />
          </button>
        </div>
      </div>

      <div className={`facebook-card social-card ${cardTheme}-theme`} id="facebook-capture-target">
        <div className="fb-header">
          <div className="fb-avatar avatar-wrapper">
            <img src={profileAvatar} alt="Avatar" />
          </div>
          <div className="fb-header-info">
            <div className="fb-name-row">
              <span className="fb-name">{profileName}</span>
              {showVerified && (
                <span className="fb-verified-icon">
                  <BadgeCheck size={14} fill="#1877f2" color="#fff" />
                </span>
              )}
            </div>
            <div className="fb-time-row">
              <span>2 hrs ago . </span>
              <Users className="fb-privacy-icon" />
            </div>
          </div>
          <button className="fb-more-btn"><MoreHorizontal size={18} /></button>
        </div>

        <div className="fb-body">
          <p className="fb-text">{renderTextContent()}</p>
        </div>

        {uploadedImages.length > 0 && (
          <div className="fb-media-container">
            {renderGridImages()}
          </div>
        )}

        <div className="fb-stats-row">
          <div className="fb-likes">
            <span className="fb-reactions-icons">
              <span className="fb-icon blue"><ThumbsUp size={10} /></span>
              <span className="fb-icon red"><Heart size={10} /></span>
            </span>
            {getLikesCount()}
          </div>
          <div className="fb-comments-shares">
            {formatNumber(comments)} Comments . {formatNumber(reposts)} Shares
          </div>
        </div>

        <div className="fb-actions">
          <button 
            onClick={onToggleLike}
            className={`fb-action-btn ${isLiked ? "active-fb" : ""}`}
          >
            <ThumbsUp size={16} /> Like
          </button>
          <button className="fb-action-btn"><MessageSquare size={16} /> Comment</button>
          <button className="fb-action-btn"><Send size={16} /> Share</button>
        </div>
      </div>
    </div>
  );
}
