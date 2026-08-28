"use client";

import React from "react";
import { 
  ThumbsUp, Heart, MessageSquare, Repeat, Send, MoreHorizontal, 
  Globe, Download, Sun, Moon 
} from "lucide-react";

export default function LinkedInPreview({
  profileAvatar,
  profileName,
  profileHeadline,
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
    const defaultText = "Hello network! I am thrilled to share our latest project development updates. Designing high-fidelity layout systems really changes the perspective on content presentation. What are your thoughts on modern UI designs?";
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
        <div className="li-collage-grid li-grid-1">
          <img src={uploadedImages[0]} className="li-collage-img" alt="LI Media" />
        </div>
      );
    }
    if (count === 2) {
      return (
        <div className="li-collage-grid li-grid-2">
          <img src={uploadedImages[0]} className="li-collage-img" alt="LI Media" />
          <img src={uploadedImages[1]} className="li-collage-img" alt="LI Media" />
        </div>
      );
    }
    if (count === 3) {
      return (
        <div className="li-collage-grid li-grid-3">
          <img src={uploadedImages[0]} className="li-collage-img" alt="LI Media" />
          <img src={uploadedImages[1]} className="li-collage-img" alt="LI Media" />
          <img src={uploadedImages[2]} className="li-collage-img" alt="LI Media" />
        </div>
      );
    }
    if (count === 4) {
      return (
        <div className="li-collage-grid li-grid-4">
          <img src={uploadedImages[0]} className="li-collage-img" alt="LI Media" />
          <img src={uploadedImages[1]} className="li-collage-img" alt="LI Media" />
          <img src={uploadedImages[2]} className="li-collage-img" alt="LI Media" />
          <img src={uploadedImages[3]} className="li-collage-img" alt="LI Media" />
        </div>
      );
    }
    return (
      <div className="li-collage-grid li-grid-5">
        <img src={uploadedImages[0]} className="li-collage-img" alt="LI Media" />
        <img src={uploadedImages[1]} className="li-collage-img" alt="LI Media" />
        <img src={uploadedImages[2]} className="li-collage-img" alt="LI Media" />
        <img src={uploadedImages[3]} className="li-collage-img" alt="LI Media" />
        {count === 5 ? (
          <img src={uploadedImages[4]} className="li-collage-img" alt="LI Media" />
        ) : (
          <div className="li-more-overlay">
            <img src={uploadedImages[4]} className="li-collage-img" alt="LI Media" />
            <div className="li-more-overlay-text">+{count - 4}</div>
          </div>
        )}
      </div>
    );
  };

  return (
    <div className="preview-card-wrapper" data-platform="linkedin">
      <div className="preview-card-header-actions">
        <span className="platform-badge linkedin-badge">LinkedIn</span>
        <div className="card-controls">
          <button onClick={onToggleTheme}>
            {cardTheme === "light" ? <Moon size={14} /> : <Sun size={14} />}
          </button>
          <button onClick={() => exportCard("linkedin", "linkedin-capture-target")}>
            <Download size={14} />
          </button>
        </div>
      </div>

      <div className={`linkedin-card social-card ${cardTheme}-theme`} id="linkedin-capture-target">
        <div className="li-header">
          <div className="li-avatar avatar-wrapper">
            <img src={profileAvatar} alt="Avatar" />
          </div>
          <div className="li-header-info">
            <div className="li-name-row">
              <span className="li-name">{profileName}</span>
              <span className="li-degree">. 1st</span>
            </div>
            <span className="li-headline">{profileHeadline}</span>
            <span className="li-time-row">
              <span className="li-time">2h .</span>
              <Globe className="li-globe" />
            </span>
          </div>
          <button className="li-options-btn"><MoreHorizontal size={18} /></button>
        </div>

        <div className="li-content">
          <p className="li-text">{renderTextContent()}</p>
        </div>

        {uploadedImages.length > 0 && (
          <div className="li-media-container">
            {renderGridImages()}
          </div>
        )}

        <div className="li-social-counts">
          <div className="li-reactions">
            <span className="li-reaction-icons">
              <span className="li-icon-holder blue"><ThumbsUp size={10} /></span>
              <span className="li-icon-holder red"><Heart size={10} /></span>
            </span>
            <span className="li-likes-count">{getLikesCount()}</span>
          </div>
          <div className="li-comments-shares">
            {formatNumber(comments)} comments . {formatNumber(reposts)} reposts
          </div>
        </div>

        <div className="li-actions">
          <button 
            onClick={onToggleLike}
            className={`li-action-btn ${isLiked ? "active-blue" : ""}`}
          >
            <ThumbsUp size={16} /> 
            <span>Like</span>
          </button>
          <button className="li-action-btn"><MessageSquare size={16} /> <span>Comment</span></button>
          <button className="li-action-btn"><Repeat size={16} /> <span>Repost</span></button>
          <button className="li-action-btn"><Send size={16} /> <span>Send</span></button>
        </div>
      </div>
    </div>
  );
}
