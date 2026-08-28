"use client";

import React from "react";
import { 
  BadgeCheck, MoreHorizontal, Heart, MessageSquare, Send, 
  Bookmark, ChevronLeft, ChevronRight, Image as ImageIcon, 
  Download, Sun, Moon 
} from "lucide-react";

export default function InstagramPreview({
  profileAvatar,
  profileHandle,
  showVerified,
  postText,
  uploadedImages,
  likes,
  comments,
  isLiked,
  onToggleLike,
  cardTheme,
  onToggleTheme,
  exportCard,
  clampEnabled,
  clampLimit,
  isExpanded,
  onToggleExpand,
  igFit,
  onToggleFit,
  igActiveSlide,
  setIgActiveSlide,
  formatNumber,
  formatNumberCommas
}) {
  const cleanHandle = profileHandle.toLowerCase().replace(/[^a-z0-9_.]/g, '');

  const renderTextContent = () => {
    const defaultText = "This is where your Instagram caption will go. Highlight your visual post, add hashtags, and links. #visual #design #uiux #aesthetic";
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

  return (
    <div className="preview-card-wrapper" data-platform="instagram">
      <div className="preview-card-header-actions">
        <span className="platform-badge ig-badge">Instagram</span>
        <div className="card-controls">
          <button 
            onClick={onToggleFit}
            title="Toggle crop fit: Square (1:1) vs Original aspect ratio"
            className="text-[10px] font-bold px-2.5 rounded-full border border-builder flex items-center justify-center min-w-[64px] hover:bg-white/5 cursor-pointer text-secondary"
          >
            {igFit === "cover" ? "1:1 Crop" : "Original"}
          </button>
          <button onClick={onToggleTheme}>
            {cardTheme === "light" ? <Moon size={14} /> : <Sun size={14} />}
          </button>
          <button onClick={() => exportCard("instagram", "ig-capture-target")}>
            <Download size={14} />
          </button>
        </div>
      </div>
      
      <div className={`instagram-card social-card ${cardTheme}-theme`} id="ig-capture-target">
        <div className="ig-card-header">
          <div className="ig-avatar avatar-wrapper">
            <img src={profileAvatar} alt="Avatar" />
          </div>
          <div className="ig-header-text">
            <span className="ig-username">
              {cleanHandle}
              {showVerified && (
                <span className="ig-verified-icon ml-1">
                  <BadgeCheck size={14} fill="#0095f6" color="#fff" />
                </span>
              )}
            </span>
          </div>
          <button className="ig-more-btn"><MoreHorizontal size={18} /></button>
        </div>
        
        <div className="ig-media-box">
          {uploadedImages.length === 0 ? (
            <div className="ig-slide-empty">
              <ImageIcon size={44} />
              <p>Upload visual media or click a preset in the sidebar to fill</p>
            </div>
          ) : (
            <>
              <div 
                className="ig-carousel-wrapper" 
                style={{ transform: `translateX(-${igActiveSlide * 100}%)`, transition: "transform 0.35s ease" }}
              >
                {uploadedImages.map((src, i) => (
                  <div key={i} className="ig-slide">
                    <img src={src} style={{ objectFit: igFit }} alt="Instagram Media" />
                  </div>
                ))}
              </div>
              
              {igActiveSlide > 0 && (
                <button onClick={() => setIgActiveSlide(igActiveSlide - 1)} className="carousel-nav-btn prev">
                  <ChevronLeft size={16} />
                </button>
              )}
              {igActiveSlide < uploadedImages.length - 1 && (
                <button onClick={() => setIgActiveSlide(igActiveSlide + 1)} className="carousel-nav-btn next">
                  <ChevronRight size={16} />
                </button>
              )}
              
              {uploadedImages.length > 1 && (
                <div className="carousel-indicators">
                  {uploadedImages.map((_, i) => (
                    <span 
                      key={i} 
                      className={`carousel-dot ${igActiveSlide === i ? "active" : ""}`}
                      onClick={() => setIgActiveSlide(i)}
                    />
                  ))}
                </div>
              )}
            </>
          )}
        </div>

        <div className="ig-actions-row">
          <div className="ig-left-actions">
            <button 
              onClick={onToggleLike}
              className={`ig-action-icon ${isLiked ? "active-like" : ""}`}
            >
              <Heart size={24} />
            </button>
            <button className="ig-action-icon"><MessageSquare size={24} /></button>
            <button className="ig-action-icon"><Send size={24} /></button>
          </div>
          <div className="ig-right-actions">
            <button className="ig-action-icon"><Bookmark size={24} /></button>
          </div>
        </div>

        <div className="ig-content-area">
          <div className="ig-likes">{getLikesCount()} likes</div>
          <div className="ig-caption-block">
            <span className="ig-caption-username">{cleanHandle}</span>
            <span className="ig-caption-text">{renderTextContent()}</span>
          </div>
          <div className="ig-comments-prompt">View all {formatNumber(comments)} comments</div>
          <div className="ig-time">1 DAY AGO</div>
        </div>
      </div>
    </div>
  );
}
