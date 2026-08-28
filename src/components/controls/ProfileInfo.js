"use client";

import React, { useState, useRef, useEffect } from "react";
import { User, Camera, Plus, X, Trash2 } from "lucide-react";
import Toggle from "../ui/Toggle";

export default function ProfileInfo({
  profiles,
  setProfiles,
  activeProfileIndex,
  setActiveProfileIndex
}) {
  const avatarInputRef = useRef(null);
  const modalAvatarInputRef = useRef(null);

  // Modal open state
  const [showModal, setShowModal] = useState(false);

  // Temporary state for creating a new profile inside modal
  const [tempProfile, setTempProfile] = useState({
    type: "business",
    customType: "",
    name: "",
    handle: "",
    headline: "",
    avatar: "",
    verified: false
  });



  const activeProfile = profiles[activeProfileIndex] || profiles[0] || {};

  const updateActiveProfileField = (field, val) => {
    setProfiles(prev => prev.map((p, idx) => {
      if (idx === activeProfileIndex) {
        return { ...p, [field]: val };
      }
      return p;
    }));
  };

  const handleAvatarChange = (e) => {
    const file = e.target.files[0];
    if (file && file.type.startsWith("image/")) {
      const reader = new FileReader();
      reader.onload = (event) => {
        updateActiveProfileField("avatar", event.target.result);
      };
      reader.readAsDataURL(file);
    }
  };

  const handleModalAvatarChange = (e) => {
    const file = e.target.files[0];
    if (file && file.type.startsWith("image/")) {
      const reader = new FileReader();
      reader.onload = (event) => {
        setTempProfile(prev => ({
          ...prev,
          avatar: event.target.result
        }));
      };
      reader.readAsDataURL(file);
    }
  };

  const createNewProfile = (e) => {
    e.preventDefault();
    const finalType = tempProfile.type === "other" ? tempProfile.customType : tempProfile.type;
    const newProfile = {
      id: "profile_" + Date.now(),
      type: finalType || "custom",
      name: tempProfile.name,
      handle: tempProfile.handle,
      headline: tempProfile.headline,
      avatar: tempProfile.avatar || "/profile.png",
      verified: tempProfile.verified
    };
    setProfiles(prev => [...prev, newProfile]);
    setActiveProfileIndex(profiles.length); // Switch to the newly created profile
    setShowModal(false);
  };

  const deleteActiveProfile = () => {
    if (profiles.length <= 1) return;
    const activeId = activeProfile.id;
    setProfiles(prev => prev.filter((p) => p.id !== activeId));
    setActiveProfileIndex(0);
  };

  return (
    <>
      <section className="sidebar-section">
        {/* Profile Header Row with Clickable Avatar Stack and Plus Button */}
        <div className="profile-section-header">
          <h3 className="flex items-center gap-2">
            <User size={14} /> Profile Info
          </h3>
          <div className="profile-switcher-controls">
            {/* Horizontal stack of all profiles */}
            <div className="profiles-avatar-stack">
              {profiles.map((p, idx) => (
                <button
                  key={p.id || idx}
                  type="button"
                  onClick={() => setActiveProfileIndex(idx)}
                  className={`profile-stack-item ${activeProfileIndex === idx ? "active" : ""}`}
                  title={`${p.name || "Profile"} (${p.type || "custom"})`}
                >
                  <img 
                    src={p.avatar || "/profile.png"} 
                    alt={p.name || "profile avatar"} 
                  />
                </button>
              ))}
            </div>
            
            <button
              type="button"
              onClick={() => {
                setTempProfile({
                  type: "business",
                  customType: "",
                  name: "",
                  handle: "",
                  headline: "",
                  avatar: "",
                  verified: false
                });
                setShowModal(true);
              }}
              className="profile-add-btn"
              title="Create New Profile"
            >
              <Plus size={14} />
            </button>
          </div>
        </div>

        {/* Regular Sidebar Fields for Editing Currently Selected Profile */}
        <div className="input-group-row">
          <div className="avatar-uploader">
            <label onClick={() => avatarInputRef.current.click()} className="avatar-label">
              <img src={activeProfile.avatar || "/profile.png"} alt="Avatar" />
              <span className="upload-overlay">
                <Camera />
              </span>
            </label>
            <input 
              type="file" 
              ref={avatarInputRef} 
              onChange={handleAvatarChange} 
              accept="image/*" 
              style={{ display: "none" }} 
            />
          </div>
          <div className="profile-text-inputs">
            <div className="input-field">
              <label htmlFor="profile-full-name">Full Name</label>
              <input 
                id="profile-full-name"
                type="text" 
                value={activeProfile.name || ""} 
                onChange={(e) => updateActiveProfileField("name", e.target.value)} 
              />
            </div>
            <div className="input-field">
              <label htmlFor="profile-username">Username / Handle</label>
              <input 
                id="profile-username"
                type="text" 
                value={activeProfile.handle || ""} 
                onChange={(e) => updateActiveProfileField("handle", e.target.value)} 
              />
            </div>
          </div>
        </div>
        <div className="input-field">
          <label htmlFor="profile-bio">Bio / Title (LinkedIn / Twitter)</label>
          <input 
            id="profile-bio"
            type="text" 
            value={activeProfile.headline || ""} 
            onChange={(e) => updateActiveProfileField("headline", e.target.value)} 
          />
        </div>

        <div className="flex items-center justify-between mt-4">
          <Toggle 
            id="profile-verified-toggle"
            label="Show Verified Badge" 
            checked={activeProfile.verified || false} 
            onChange={(checked) => updateActiveProfileField("verified", checked)} 
            className="checkbox-row mt-0"
          />

          {profiles.length > 1 && (
            <button
              type="button"
              onClick={deleteActiveProfile}
              className="text-danger hover:text-danger-hover p-1.5 rounded-lg hover:bg-danger/10 flex items-center gap-1 text-[11px] font-bold cursor-pointer transition-colors"
              title="Delete Active Profile"
            >
              <Trash2 size={12} />
              <span>Delete</span>
            </button>
          )}
        </div>
      </section>

      {/* Configuration Dialog Modal */}
      {showModal && (
        <div className="modal-overlay" onClick={() => setShowModal(false)}>
          <div className="modal-content" onClick={(e) => e.stopPropagation()}>
            <div className="modal-header">
              <h4>Create New Profile</h4>
              <button 
                type="button" 
                onClick={() => setShowModal(false)}
                className="modal-close-btn"
              >
                <X size={16} />
              </button>
            </div>

            <form onSubmit={createNewProfile}>
              <div className="input-field mb-3">
                <label htmlFor="modal-profile-type">Profile Type</label>
                <select 
                  id="modal-profile-type"
                  value={tempProfile.type}
                  onChange={(e) => setTempProfile(prev => ({ ...prev, type: e.target.value }))}
                  className="w-full bg-card-builder border border-builder rounded px-3 py-2 text-sm text-primary outline-none focus:border-accent-primary"
                >
                  <option value="personal">Personal</option>
                  <option value="business">Business</option>
                  <option value="creator">Creator</option>
                  <option value="brand">Brand</option>
                  <option value="other">Other (Custom Label)</option>
                </select>
              </div>

              {tempProfile.type === "other" && (
                <div className="input-field mb-4">
                  <label htmlFor="modal-profile-custom-type">Custom Profile Label</label>
                  <input 
                    id="modal-profile-custom-type"
                    type="text"
                    required
                    placeholder="e.g. Agency, Partner, Team"
                    value={tempProfile.customType} 
                    onChange={(e) => setTempProfile(prev => ({ ...prev, customType: e.target.value }))} 
                  />
                </div>
              )}

              <div className="input-group-row">
                <div className="avatar-uploader">
                  <label onClick={() => modalAvatarInputRef.current.click()} className="avatar-label">
                    <img src={tempProfile.avatar || "/profile.png"} alt="New Profile Logo" />
                    <span className="upload-overlay">
                      <Camera />
                    </span>
                  </label>
                  <input 
                    type="file" 
                    ref={modalAvatarInputRef} 
                    onChange={handleModalAvatarChange} 
                    accept="image/*" 
                    style={{ display: "none" }} 
                  />
                </div>
                <div className="profile-text-inputs">
                  <div className="input-field">
                    <label htmlFor="modal-profile-name">Full Name</label>
                    <input 
                      id="modal-profile-name"
                      type="text" 
                      required
                      value={tempProfile.name} 
                      onChange={(e) => setTempProfile(prev => ({ ...prev, name: e.target.value }))} 
                    />
                  </div>
                  <div className="input-field">
                    <label htmlFor="modal-profile-handle">Username / Handle</label>
                    <input 
                      id="modal-profile-handle"
                      type="text" 
                      required
                      value={tempProfile.handle} 
                      onChange={(e) => setTempProfile(prev => ({ ...prev, handle: e.target.value }))} 
                    />
                  </div>
                </div>
              </div>

              <div className="input-field">
                <label htmlFor="modal-profile-bio">Bio / Headline Description</label>
                <input 
                  id="modal-profile-bio"
                  type="text" 
                  value={tempProfile.headline} 
                  onChange={(e) => setTempProfile(prev => ({ ...prev, headline: e.target.value }))} 
                />
              </div>

              <Toggle 
                id="modal-profile-verified"
                label="Show Verified Badge" 
                checked={tempProfile.verified} 
                onChange={(checked) => setTempProfile(prev => ({ ...prev, verified: checked }))} 
                className="checkbox-row mt-0"
              />

              <div className="modal-footer">
                <button 
                  type="button" 
                  onClick={() => setShowModal(false)}
                  className="btn btn-secondary py-2"
                >
                  Cancel
                </button>
                <button 
                  type="submit" 
                  className="modal-save-btn"
                >
                  Create Profile
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </>
  );
}
