"use client";

import React from "react";
import InstagramPreview from "./InstagramPreview";
import TwitterPreview from "./TwitterPreview";
import LinkedInPreview from "./LinkedInPreview";
import FacebookPreview from "./FacebookPreview";

export default function PreviewsGrid({
  activeFilter,
  profileAvatar,
  profileName,
  profileHandle,
  profileHeadline,
  showVerified,
  
  // Separate text content for each platform
  instagramText,
  twitterText,
  linkedinText,
  facebookText,

  uploadedImages,
  likes,
  comments,
  reposts,
  views,
  isLiked,
  onToggleLike,
  cardThemes,
  onToggleTheme,
  exportCard,

  // Clamping configuration states
  clampLimits,
  clampEnabled,
  expandedTexts,
  onToggleExpand,

  // Instagram specific controls
  igFit,
  onToggleFit,
  igActiveSlide,
  setIgActiveSlide,

  formatNumber,
  formatNumberCommas
}) {
  return (
    <div className="previews-grid">
      {/* INSTAGRAM PREVIEW */}
      {(activeFilter === "all" || activeFilter === "instagram") && (
        <InstagramPreview
          profileAvatar={profileAvatar}
          profileHandle={profileHandle}
          showVerified={showVerified}
          postText={instagramText}
          uploadedImages={uploadedImages}
          likes={likes}
          comments={comments}
          isLiked={isLiked.instagram}
          onToggleLike={() => onToggleLike("instagram")}
          cardTheme={cardThemes.instagram}
          onToggleTheme={() => onToggleTheme("instagram")}
          exportCard={exportCard}
          clampEnabled={clampEnabled.instagram}
          clampLimit={clampLimits.instagram}
          isExpanded={expandedTexts.instagram}
          onToggleExpand={(expanded) => onToggleExpand("instagram", expanded)}
          igFit={igFit}
          onToggleFit={onToggleFit}
          igActiveSlide={igActiveSlide}
          setIgActiveSlide={setIgActiveSlide}
          formatNumber={formatNumber}
          formatNumberCommas={formatNumberCommas}
        />
      )}

      {/* TWITTER PREVIEW */}
      {(activeFilter === "all" || activeFilter === "twitter") && (
        <TwitterPreview
          profileAvatar={profileAvatar}
          profileName={profileName}
          profileHandle={profileHandle}
          showVerified={showVerified}
          postText={twitterText}
          uploadedImages={uploadedImages}
          likes={likes}
          comments={comments}
          reposts={reposts}
          views={views}
          isLiked={isLiked.twitter}
          onToggleLike={() => onToggleLike("twitter")}
          cardTheme={cardThemes.twitter}
          onToggleTheme={() => onToggleTheme("twitter")}
          exportCard={exportCard}
          clampEnabled={clampEnabled.twitter}
          clampLimit={clampLimits.twitter}
          isExpanded={expandedTexts.twitter}
          onToggleExpand={(expanded) => onToggleExpand("twitter", expanded)}
          formatNumber={formatNumber}
        />
      )}

      {/* LINKEDIN PREVIEW */}
      {(activeFilter === "all" || activeFilter === "linkedin") && (
        <LinkedInPreview
          profileAvatar={profileAvatar}
          profileName={profileName}
          profileHeadline={profileHeadline}
          postText={linkedinText}
          uploadedImages={uploadedImages}
          likes={likes}
          comments={comments}
          reposts={reposts}
          isLiked={isLiked.linkedin}
          onToggleLike={() => onToggleLike("linkedin")}
          cardTheme={cardThemes.linkedin}
          onToggleTheme={() => onToggleTheme("linkedin")}
          exportCard={exportCard}
          clampEnabled={clampEnabled.linkedin}
          clampLimit={clampLimits.linkedin}
          isExpanded={expandedTexts.linkedin}
          onToggleExpand={(expanded) => onToggleExpand("linkedin", expanded)}
          formatNumber={formatNumber}
          formatNumberCommas={formatNumberCommas}
        />
      )}

      {/* FACEBOOK PREVIEW */}
      {(activeFilter === "all" || activeFilter === "facebook") && (
        <FacebookPreview
          profileAvatar={profileAvatar}
          profileName={profileName}
          showVerified={showVerified}
          postText={facebookText}
          uploadedImages={uploadedImages}
          likes={likes}
          comments={comments}
          reposts={reposts}
          isLiked={isLiked.facebook}
          onToggleLike={() => onToggleLike("facebook")}
          cardTheme={cardThemes.facebook}
          onToggleTheme={() => onToggleTheme("facebook")}
          exportCard={exportCard}
          clampEnabled={clampEnabled.facebook}
          clampLimit={clampLimits.facebook}
          isExpanded={expandedTexts.facebook}
          onToggleExpand={(expanded) => onToggleExpand("facebook", expanded)}
          formatNumber={formatNumber}
          formatNumberCommas={formatNumberCommas}
        />
      )}
    </div>
  );
}
