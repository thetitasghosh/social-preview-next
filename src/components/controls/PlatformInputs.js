"use client";

import React, { useState } from "react";
import { FileText } from "lucide-react";
import Toggle from "../ui/Toggle";

export default function PlatformInputs({
  instagramText,
  setInstagramText,
  twitterText,
  setTwitterText,
  linkedinText,
  setLinkedinText,
  facebookText,
  setFacebookText,

  clampLimits,
  setClampLimits,
  clampEnabled,
  setClampEnabled
}) {
  const [activeTab, setActiveTab] = useState("instagram");

  const handleTextChange = (platform, val) => {
    if (platform === "instagram") setInstagramText(val);
    else if (platform === "twitter") setTwitterText(val);
    else if (platform === "linkedin") setLinkedinText(val);
    else if (platform === "facebook") setFacebookText(val);
  };

  const handleLimitChange = (platform, val) => {
    setClampLimits(prev => ({
      ...prev,
      [platform]: Math.max(1, Number(val))
    }));
  };

  const handleToggleClamp = (platform, checked) => {
    setClampEnabled(prev => ({
      ...prev,
      [platform]: checked
    }));
  };

  const platforms = [
    {
      id: "instagram",
      label: "Instagram Caption",
      value: instagramText,
      defaultLimit: 120
    },
    {
      id: "twitter",
      label: "Twitter / X Post",
      value: twitterText,
      defaultLimit: 280
    },
    {
      id: "linkedin",
      label: "LinkedIn Post",
      value: linkedinText,
      defaultLimit: 180
    },
    {
      id: "facebook",
      label: "Facebook Post",
      value: facebookText,
      defaultLimit: 220
    }
  ];

  return (
    <section className="sidebar-section">
      <h3>
        <FileText /> Post Content & Clamping
      </h3>

      {/* Platform Switcher Tabs */}
      <div className="platform-tabs-nav">
        {platforms.map(platform => {
          const limit = clampLimits[platform.id] || platform.defaultLimit;
          const enabled = clampEnabled[platform.id];
          const textLength = platform.value.length;
          const isOverLimit = enabled && textLength > limit;

          return (
            <button
              key={platform.id}
              onClick={() => setActiveTab(platform.id)}
              className={`platform-tab-btn ${activeTab === platform.id ? "active" : ""}`}
              type="button"
            >
              {platform.id === "instagram" ? "IG" : platform.id === "twitter" ? "X" : platform.id === "linkedin" ? "LI" : "FB"}
              
              {/* Clamping status indicator dot */}
              {enabled && (
                <span 
                  className={`tab-indicator-dot ${isOverLimit ? "warning" : "active-clamp"}`}
                  title={isOverLimit ? "Over character clamp limit" : "Clamping enabled"}
                />
              )}
            </button>
          );
        })}
      </div>

      {/* Active Tab Textarea & Clamping settings */}
      <div className="flex flex-col gap-6">
        {platforms
          .filter(p => p.id === activeTab)
          .map(platform => {
            const limit = clampLimits[platform.id] || platform.defaultLimit;
            const enabled = clampEnabled[platform.id];
            const textLength = platform.value.length;
            
            // Calculate percentage for character limit usage
            const ratio = enabled ? Math.min(100, (textLength / limit) * 100) : 0;
            const isOverLimit = enabled && textLength > limit;

            return (
              <div key={platform.id} className="platform-input-block">
                <div className="input-field mb-2">
                  <label htmlFor={`textarea-${platform.id}`}>{platform.label}</label>
                  <textarea
                    id={`textarea-${platform.id}`}
                    rows="6"
                    value={platform.value}
                    onChange={(e) => handleTextChange(platform.id, e.target.value)}
                    placeholder={`Write your ${platform.id} post content...`}
                  />
                </div>

                {/* Clamping Controls Row */}
                <div className="flex items-center justify-between gap-4 mt-3 mb-3 bg-slate-100/50 dark:bg-slate-900/40 border border-slate-200/60 dark:border-slate-800/30 p-2.5 rounded-xl">
                  <Toggle
                    id={`clamp-toggle-${platform.id}`}
                    label="Enable Clamp"
                    checked={enabled}
                    onChange={(checked) => handleToggleClamp(platform.id, checked)}
                    className="flex items-center"
                  />

                  {enabled && (
                    <div className="flex items-center gap-2">
                      <label 
                        htmlFor={`clamp-limit-${platform.id}`}
                        className="text-[10px] font-bold text-secondary uppercase tracking-wider"
                      >
                        Limit:
                      </label>
                      <input
                        id={`clamp-limit-${platform.id}`}
                        type="number"
                        value={limit}
                        onChange={(e) => handleLimitChange(platform.id, e.target.value)}
                        className="w-16 bg-card-builder border border-builder rounded px-2 py-1 text-xs text-primary outline-none focus:border-accent-primary"
                        min="1"
                      />
                    </div>
                  )}

                  <div 
                    className="text-[11px] font-medium"
                    style={{ color: isOverLimit ? "var(--danger)" : "var(--text-secondary)" }}
                  >
                    Chars: {textLength}{enabled ? `/${limit}` : ""}
                  </div>
                </div>

                {/* Visual Usage Progress Bar */}
                {enabled && (
                  <div className="w-full bg-slate-200/10 dark:bg-slate-800/40 rounded-full h-1.5 overflow-hidden">
                    <div 
                      className="h-full rounded-full transition-all duration-300"
                      style={{ 
                        width: `${ratio}%`, 
                        backgroundColor: isOverLimit ? "var(--danger)" : "var(--accent-primary)" 
                      }}
                    />
                  </div>
                )}
              </div>
            );
          })}
      </div>
    </section>
  );
}
