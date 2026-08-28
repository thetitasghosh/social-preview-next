"use client";

import React from "react";
import { 
  History, Save, ThumbsUp, MessageSquare, Repeat, X, GripHorizontal 
} from "lucide-react";

export default function SavedHistory({
  historyList,
  onSavePost,
  onLoadItem,
  onDeleteItem,
  formatNumber
}) {
  
  // Strips emojis from string to guarantee emoji-free layout
  const cleanEmojiText = (text) => {
    if (!text) return "";
    return text.replace(/[\u{1F600}-\u{1F64F}\u{1F300}-\u{1F5FF}\u{1F680}-\u{1F6FF}\u{2600}-\u{26FF}\u{2700}-\u{27BF}\u{1F900}-\u{1F9FF}\u{1F1E6}-\u{1F1FF}]/gu, '');
  };

  const getCleanTextSnippet = (item) => {
    // Return the first non-empty text from platform texts or blank
    const text = item.instagramText || item.twitterText || item.linkedinText || item.facebookText || item.text || "";
    return cleanEmojiText(text);
  };

  return (
    <section className="sidebar-section">
      <h3 className="flex justify-between items-center w-full">
        <span className="flex items-center gap-2">
          <History size={14} /> Saved History
        </span>
        <button 
          onClick={onSavePost} 
          className="text-[10px] bg-accent-primary hover:bg-accent-hover text-white py-1 px-2.5 rounded flex items-center gap-1 font-bold cursor-pointer"
        >
          <Save size={10} /> Save Post
        </button>
      </h3>
      
      <div className="flex flex-col gap-2 max-h-[220px] overflow-y-auto pr-1">
        {historyList.length === 0 ? (
          <p className="text-xs text-muted italic text-center py-4">No saved history yet.</p>
        ) : (
          historyList.map((item) => {
            // Extract the profile information that was active when saved
            let activeProfile = {};
            if (item.profiles && item.profiles.length > 0) {
              const activeIndex = item.activeProfileIndex !== undefined ? item.activeProfileIndex : 0;
              activeProfile = item.profiles[activeIndex] || item.profiles[0] || {};
            } else {
              // Fallback for older flat records
              activeProfile = {
                name: item.name || "",
                handle: item.handle || "",
                avatar: item.avatar || "/profile.png"
              };
            }

            const cleanTextSnippet = getCleanTextSnippet(item);
            const cleanName = cleanEmojiText(activeProfile.name);
            const cleanHandle = activeProfile.handle ? activeProfile.handle.toLowerCase().replace(/[^a-z0-9_.]/g, '') : "";
            const avatarSrc = activeProfile.avatar || "/profile.png";

            return (
              <div 
                key={item.id} 
                onClick={() => onLoadItem(item)}
                className="group history-card"
              >
                <div className="flex justify-between items-center mr-6">
                  <span className="history-card-title">
                    {item.date} . {item.time}
                  </span>
                </div>

                <button 
                  onClick={(e) => onDeleteItem(e, item.id)}
                  className="absolute top-3 right-3 opacity-0 group-hover:opacity-100 transition-all duration-200 text-slate-400 hover:text-danger hover:bg-danger/10 p-1.5 rounded-lg cursor-pointer"
                  title="Delete History Post"
                >
                  <X size={12} />
                </button>

                <div className="flex items-center gap-2">
                  <div className="h-7 w-7 avatar-wrapper">
                    <img 
                      src={avatarSrc} 
                      alt="Mini avatar"
                    />
                  </div>
                  <div className="flex flex-col min-w-0">
                    <span className="history-card-author-name truncate leading-tight">
                      {cleanName}
                    </span>
                    <span className="history-card-author-handle truncate">
                      @{cleanHandle}
                    </span>
                  </div>
                </div>

                <p className="history-card-text line-clamp-2 leading-relaxed pl-0.5">
                  {cleanTextSnippet.trim() === "" ? (
                    <span className="italic text-muted text-[10px]">(No post text)</span>
                  ) : (
                    cleanTextSnippet
                  )}
                </p>

                {item.images && item.images.length > 0 && (
                  <div className="flex gap-1.5 flex-wrap pt-0.5">
                    {item.images.slice(0, 5).map((imgSrc, idx) => (
                      <div key={idx} className="relative h-8 w-8 rounded-lg overflow-hidden border border-slate-200/10 dark:border-slate-800/30 bg-black/10">
                        <img src={imgSrc} className="h-full w-full object-cover" alt="" />
                        {idx === 4 && item.images.length > 5 && (
                          <div className="absolute inset-0 bg-black/60 text-[9px] font-bold text-white flex items-center justify-center">
                            +{item.images.length - 4}
                          </div>
                        )}
                      </div>
                    ))}
                  </div>
                )}

                <div className="flex items-center gap-3.5 border-t border-slate-200/10 dark:border-slate-800/50 pt-2.5 text-[10px] text-slate-400 dark:text-slate-500 pl-0.5">
                  <span className="flex items-center gap-1 hover:text-accent-primary transition-colors">
                    <ThumbsUp size={10} className="text-accent-primary" /> {formatNumber(item.likes)}
                  </span>
                  <span className="flex items-center gap-1 hover:text-primary transition-colors">
                    <MessageSquare size={10} /> {formatNumber(item.comments)}
                  </span>
                  {item.reposts > 0 && (
                    <span className="flex items-center gap-1 hover:text-primary transition-colors">
                      <Repeat size={10} /> {formatNumber(item.reposts)}
                    </span>
                  )}
                </div>
              </div>
            );
          })
        )}
      </div>
    </section>
  );
}
