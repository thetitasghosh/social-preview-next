"use client";

import React, { useRef } from "react";
import { 
  UploadCloud, ArrowLeftRight, X, GripHorizontal, 
  Sun, Moon, RotateCcw 
} from "lucide-react";

import ProfileInfo from "./ProfileInfo";
import PlatformInputs from "./PlatformInputs";
import EngagementStats from "./EngagementStats";
import SavedHistory from "./SavedHistory";

export default function Sidebar({
  // Profile Info
  profiles,
  setProfiles,
  activeProfileIndex,
  setActiveProfileIndex,

  // Platform Inputs
  instagramText,
  setInstagramText,
  twitterText,
  setTwitterText,
  linkedinText,
  setLinkedinText,
  facebookText,
  setFacebookText,

  // Clamping Config
  clampLimits,
  setClampLimits,
  clampEnabled,
  setClampEnabled,

  // Media upload states & handlers
  uploadedImages,
  setUploadedImages,
  isDragOver,
  setIsDragOver,
  igActiveSlide,
  setIgActiveSlide,

  // Engagement Stats
  likes,
  setLikes,
  comments,
  setComments,
  reposts,
  setReposts,
  views,
  setViews,

  // Saved History
  historyList,
  onSavePost,
  onLoadItem,
  onDeleteItem,

  // App settings & resets
  builderTheme,
  setBuilderTheme,
  onResetAll,

  formatNumber
}) {
  const fileInputRef = useRef(null);

  const processFiles = (files) => {
    Array.from(files).forEach((file) => {
      if (!file.type.startsWith("image/")) return;
      const reader = new FileReader();
      reader.onload = (e) => {
        setUploadedImages(prev => [...prev, e.target.result]);
      };
      reader.readAsDataURL(file);
    });
  };

  const handleDrop = (e) => {
    e.preventDefault();
    setIsDragOver(false);
    if (e.dataTransfer && e.dataTransfer.files) {
      processFiles(e.dataTransfer.files);
    }
  };

  const removeUploadedImage = (index) => {
    setUploadedImages(prev => prev.filter((_, idx) => idx !== index));
    if (igActiveSlide >= uploadedImages.length - 1 && igActiveSlide > 0) {
      setIgActiveSlide(uploadedImages.length - 2);
    }
  };

  const handleDragStart = (e, index) => {
    e.dataTransfer.setData("text/plain", index.toString());
    e.dataTransfer.effectAllowed = "move";
  };

  const handleThumbnailDrop = (e, targetIndex) => {
    e.preventDefault();
    const sourceIndexStr = e.dataTransfer.getData("text/plain");
    if (!sourceIndexStr) return;
    
    const sourceIndex = parseInt(sourceIndexStr, 10);
    if (sourceIndex === targetIndex) return;

    const updated = [...uploadedImages];
    const [draggedItem] = updated.splice(sourceIndex, 1);
    updated.splice(targetIndex, 0, draggedItem);
    
    setUploadedImages(updated);
    setIgActiveSlide(0);
  };

  return (
    <aside className="sidebar">
      <div className="sidebar-header">
        <div className="logo-area">
          <h1>SocialPreview<span>Pro</span></h1>
        </div>
        <p className="subtitle">Craft and visualize posts across platforms</p>
      </div>

      <div className="sidebar-scroll">
        {/* Profile Details */}
        <ProfileInfo
          profiles={profiles}
          setProfiles={setProfiles}
          activeProfileIndex={activeProfileIndex}
          setActiveProfileIndex={setActiveProfileIndex}
        />

        {/* Post Content & Clamping */}
        <PlatformInputs
          instagramText={instagramText}
          setInstagramText={setInstagramText}
          twitterText={twitterText}
          setTwitterText={setTwitterText}
          linkedinText={linkedinText}
          setLinkedinText={setLinkedinText}
          facebookText={facebookText}
          setFacebookText={setFacebookText}
          clampLimits={clampLimits}
          setClampLimits={setClampLimits}
          clampEnabled={clampEnabled}
          setClampEnabled={setClampEnabled}
        />

        {/* Media Attachments */}
        <section className="sidebar-section">
          <h3>
            <UploadCloud size={14} /> Media Attachment
          </h3>
          <div 
            className={`upload-dropzone ${isDragOver ? "dragover" : ""}`}
            onClick={() => fileInputRef.current.click()}
            onDragOver={(e) => { e.preventDefault(); setIsDragOver(true); }}
            onDragLeave={() => setIsDragOver(false)}
            onDrop={handleDrop}
          >
            <UploadCloud className="upload-icon" />
            <p>Drag and drop images here or <span>browse</span></p>
          </div>
          <input 
            type="file" 
            ref={fileInputRef} 
            onChange={(e) => processFiles(e.target.files)} 
            accept="image/*" 
            multiple 
            style={{ display: "none" }} 
          />
          
          {uploadedImages.length > 1 && (
            <div className="flex items-center gap-1.5 mt-2.5 mb-1.5 text-xs text-secondary font-medium">
              <ArrowLeftRight size={12} />
              <span>Drag thumbnails to reorder preview</span>
            </div>
          )}

          <div className="uploaded-files-list" id="uploaded-files-container">
            {uploadedImages.map((src, index) => (
              <div 
                key={index} 
                className="uploaded-img-card cursor-grab active:cursor-grabbing"
                draggable
                onDragStart={(e) => handleDragStart(e, index)}
                onDragOver={(e) => e.preventDefault()}
                onDrop={(e) => handleThumbnailDrop(e, index)}
              >
                <img src={src} alt="Upload Thumbnail" draggable={false} />
                <button onClick={() => removeUploadedImage(index)} className="remove-img-btn">
                  <X />
                </button>
                <div className="absolute bottom-1 left-1 bg-black/60 rounded px-1 text-[9px] text-white flex items-center gap-0.5">
                  <GripHorizontal size={8} /> {index + 1}
                </div>
              </div>
            ))}
          </div>
        </section>

        {/* Engagement Stats */}
        <EngagementStats
          likes={likes}
          setLikes={setLikes}
          comments={comments}
          setComments={setComments}
          reposts={reposts}
          setReposts={setReposts}
          views={views}
          setViews={setViews}
        />

        {/* History Section */}
        <SavedHistory
          historyList={historyList}
          onSavePost={onSavePost}
          onLoadItem={onLoadItem}
          onDeleteItem={onDeleteItem}
          formatNumber={formatNumber}
        />
      </div>

      {/* Sidebar Footer */}
      <div className="sidebar-footer">
        <button 
          onClick={() => setBuilderTheme(prev => prev === "dark" ? "light" : "dark")} 
          className="btn btn-secondary text-primary"
        >
          {builderTheme === "dark" ? <Sun /> : <Moon />}
          <span>Theme</span>
        </button>
        <button onClick={onResetAll} className="btn btn-danger">
          <RotateCcw />
          <span>Reset Controls</span>
        </button>
      </div>
    </aside>
  );
}
