"use client";

import React from "react";
import { 
  BadgeCheck, MoreHorizontal, MessageSquare, Repeat, Heart, 
  Eye, Download, Sun, Moon 
} from "lucide-react";

export default function TwitterPreview({
  profileAvatar,
  profileName,
  profileHandle,
  showVerified,
  postText,
  uploadedImages,
  likes,
  comments,
  reposts,
  views,
  isLiked,
  onToggleLike,
  cardTheme,
  onToggleTheme,
  exportCard,
  clampEnabled,
  clampLimit,
  isExpanded,
  onToggleExpand,
  formatNumber
}) {
  const cleanHandle = profileHandle.toLowerCase().replace(/[^a-z0-9_.]/g, '');

  const renderTextContent = () => {
    const defaultText = "This is a live preview of a Tweet. Short, punchy, and modern! Add links and up to 4 images below. #buildinpublic";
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
    return formatNumber(baseLikes);
  };

  const renderGridImages = () => {
    const count = uploadedImages.length;
    if (count === 0) return null;
    const displayCount = Math.min(count, 4);
    return (
      <div className={`x-collage-grid x-grid-${displayCount}`}>
        {uploadedImages.slice(0, displayCount).map((src, i) => (
          <img key={i} src={src} className="x-collage-img" alt="X Media" />
        ))}
      </div>
    );
  };

  return (
    <div className="preview-card-wrapper" data-platform="twitter">
      <div className="preview-card-header-actions">
        <span className="platform-badge twitter-badge">Twitter / X</span>
        <div className="card-controls">
          <button onClick={onToggleTheme}>
            {cardTheme === "light" ? <Moon size={14} /> : <Sun size={14} />}
          </button>
          <button onClick={() => exportCard("twitter", "twitter-capture-target")}>
            <Download size={14} />
          </button>
        </div>
      </div>

      <div className={`twitter-card social-card ${cardTheme}-theme`} id="twitter-capture-target">
        <div className="x-layout">
          <div className="x-left-col">
            <div className="x-avatar avatar-wrapper">
              <img src={profileAvatar} alt="Avatar" />
            </div>
          </div>
          <div className="x-right-col">
            <div className="x-header">
              <div className="x-user-details">
                <span className="x-display-name">{profileName}</span>
                {showVerified && (
                  <span className="x-verified-icon">
                    <BadgeCheck 
                      size={14} 
                      fill="#1d9bf0" 
                      color={cardTheme === "light" ? "#fff" : "#000"} 
                    />
                  </span>
                )}
                <span className="x-handle">@{cleanHandle}</span>
                <span className="x-dot">.</span>
                <span className="x-time">2h</span>
              </div>
              <button className="x-more-btn"><MoreHorizontal size={16} /></button>
            </div>
            
            <div className="x-post-body">
              <p className="x-text">{renderTextContent()}</p>
              
              {uploadedImages.length > 0 && (
                <div className="x-media-container">
                  {renderGridImages()}
                </div>
              )}
            </div>

            <div className="x-actions-row">
              <button className="x-action">
                <MessageSquare size={16} />
                <span>{formatNumber(comments)}</span>
              </button>
              <button className="x-action action-repost">
                <Repeat size={16} />
                <span>{formatNumber(reposts)}</span>
              </button>
              <button 
                onClick={onToggleLike}
                className={`x-action action-like ${isLiked ? "active-like" : ""}`}
              >
                <Heart size={16} />
                <span>{getLikesCount()}</span>
              </button>
              <button className="x-action">
                <Eye size={16} />
                <span>{formatNumber(views)}</span>
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
