"use client";

import React, { useState, useEffect, useRef } from "react";
import Sidebar from "@/components/controls/Sidebar";
import PreviewsGrid from "@/components/previews/PreviewsGrid";

export default function Home() {
  // --- States ---
  const [profiles, setProfiles] = useState(() => {
    if (typeof window !== "undefined") {
      const savedProfiles = localStorage.getItem("social_preview_profiles_list");
      if (savedProfiles) {
        try {
          const parsed = JSON.parse(savedProfiles);
          if (Array.isArray(parsed) && parsed.length > 0) {
            return parsed;
          }
        } catch (e) {
          console.error(e);
        }
      }
    }
    return [
      {
        id: "personal",
        type: "personal",
        name: "Titas Ghosh",
        handle: "thetitasghosh",
        headline: "Lead UI/UX Designer & Frontend Advocate | Building the future of web interfaces",
        avatar: "/profile.png",
        verified: true
      },
      {
        id: "business",
        type: "business",
        name: "Studio Chroma",
        handle: "chroma_studio",
        headline: "Digital Product Studio crafting elite mobile and web products.",
        avatar: "https://images.unsplash.com/photo-1572044162444-ad60f128bde3?auto=format&fit=crop&w=150&h=150&q=80",
        verified: true
      }
    ];
  });

  const [activeProfileIndex, setActiveProfileIndex] = useState(() => {
    if (typeof window !== "undefined") {
      const savedIndex = localStorage.getItem("social_preview_active_profile_index");
      if (savedIndex) {
        const parsedIdx = Number(savedIndex);
        if (!isNaN(parsedIdx)) return parsedIdx;
      }
    }
    return 0;
  });

  // Platform-specific post description texts
  const [instagramText, setInstagramText] = useState("");
  const [twitterText, setTwitterText] = useState("");
  const [linkedinText, setLinkedinText] = useState("");
  const [facebookText, setFacebookText] = useState("");

  // Dynamic clamping limits and toggles
  const [clampLimits, setClampLimits] = useState({
    instagram: 120,
    twitter: 280,
    linkedin: 180,
    facebook: 220
  });

  const [clampEnabled, setClampEnabled] = useState({
    instagram: true,
    twitter: false,
    linkedin: true,
    facebook: true
  });

  const [uploadedImages, setUploadedImages] = useState([]);
  const [likes, setLikes] = useState(1240);
  const [comments, setComments] = useState(84);
  const [reposts, setReposts] = useState(32);
  const [views, setViews] = useState(48200);
  
  // Custom states for platform previews
  const [isLiked, setIsLiked] = useState({
    instagram: false,
    twitter: false,
    linkedin: false,
    facebook: false
  });
  
  const [expandedTexts, setExpandedTexts] = useState({
    instagram: false,
    twitter: false,
    linkedin: false,
    facebook: false
  });
  
  const [cardThemes, setCardThemes] = useState({
    instagram: "light",
    twitter: "dark",
    linkedin: "light",
    facebook: "light"
  });

  const [builderTheme, setBuilderTheme] = useState("dark");
  const [activeFilter, setActiveFilter] = useState("all");
  const [igActiveSlide, setIgActiveSlide] = useState(0);
  const [igFit, setIgFit] = useState("cover"); // "cover" (1:1) or "contain" (Original)
  
  const [isDragOver, setIsDragOver] = useState(false);
  const [historyList, setHistoryList] = useState([]);

  const dbRef = useRef(null);

  // --- IndexedDB Setup ---
  useEffect(() => {
    const request = window.indexedDB.open("SocialPreviewProDB", 2);
    
    request.onerror = (event) => {
      console.error("IndexedDB failed to open:", event);
    };
    
    request.onsuccess = (event) => {
      dbRef.current = event.target.result;
      loadHistoryFromDB();
    };
    
    request.onupgradeneeded = (event) => {
      const db = event.target.result;
      if (!db.objectStoreNames.contains("postsHistory")) {
        db.createObjectStore("postsHistory", { keyPath: "id", autoIncrement: true });
      }
    };
  }, []);



  useEffect(() => {
    if (typeof window !== "undefined") {
      localStorage.setItem("social_preview_profiles_list", JSON.stringify(profiles));
    }
  }, [profiles]);

  useEffect(() => {
    if (typeof window !== "undefined") {
      localStorage.setItem("social_preview_active_profile_index", String(activeProfileIndex));
    }
  }, [activeProfileIndex]);

  // Sync builder theme to document body
  useEffect(() => {
    if (builderTheme === "dark") {
      document.body.classList.remove("light-theme");
      document.body.classList.add("dark-theme");
    } else {
      document.body.classList.remove("dark-theme");
      document.body.classList.add("light-theme");
    }
  }, [builderTheme]);

  // --- IndexedDB Logic ---
  const savePostToHistory = () => {
    if (!dbRef.current) return;
    
    const record = {
      date: new Date().toLocaleDateString(),
      time: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
      profiles,
      activeProfileIndex,
      instagramText,
      twitterText,
      linkedinText,
      facebookText,
      clampLimits,
      clampEnabled,
      likes,
      comments,
      reposts,
      views,
      images: [...uploadedImages]
    };

    const transaction = dbRef.current.transaction(["postsHistory"], "readwrite");
    const store = transaction.objectStore("postsHistory");
    const request = store.add(record);

    request.onsuccess = () => {
      loadHistoryFromDB();
    };
  };

  function loadHistoryFromDB() {
    if (!dbRef.current) return;

    const transaction = dbRef.current.transaction(["postsHistory"], "readonly");
    const store = transaction.objectStore("postsHistory");
    const request = store.getAll();

    request.onsuccess = (event) => {
      const sorted = event.target.result.reverse();
      setHistoryList(sorted);
    };
  }

  const loadHistoryItem = (item) => {
    if (item.profiles) {
      setProfiles(item.profiles);
      setActiveProfileIndex(item.activeProfileIndex !== undefined ? item.activeProfileIndex : 0);
    } else {
      // Fallback from personal/business structure or older flat structure
      const personal = item.personalProfile || {
        name: item.name || "",
        handle: item.handle || "",
        headline: item.headline || "",
        avatar: item.avatar || "/profile.png",
        verified: item.verified || false
      };
      const business = item.businessProfile || {
        name: "Studio Chroma",
        handle: "chroma_studio",
        headline: "Digital Product Studio crafting elite mobile and web products.",
        avatar: "https://images.unsplash.com/photo-1572044162444-ad60f128bde3?auto=format&fit=crop&w=150&h=150&q=80",
        verified: true
      };
      setProfiles([
        { id: "personal", type: "personal", ...personal },
        { id: "business", type: "business", ...business }
      ]);
      setActiveProfileIndex(item.activeProfileType === "business" ? 1 : 0);
    }
    
    // Load platform specific text or fallback if old record
    setInstagramText(item.instagramText !== undefined ? item.instagramText : (item.text || ""));
    setTwitterText(item.twitterText !== undefined ? item.twitterText : (item.text || ""));
    setLinkedinText(item.linkedinText !== undefined ? item.linkedinText : (item.text || ""));
    setFacebookText(item.facebookText !== undefined ? item.facebookText : (item.text || ""));

    setClampLimits(item.clampLimits || { instagram: 120, twitter: 280, linkedin: 180, facebook: 220 });
    setClampEnabled(item.clampEnabled || { instagram: true, twitter: false, linkedin: true, facebook: true });

    setLikes(item.likes || 0);
    setComments(item.comments || 0);
    setReposts(item.reposts || 0);
    setViews(item.views || 0);
    setUploadedImages([...(item.images || [])]);
    setIgActiveSlide(0);

    // Reset interactions
    setIsLiked({ instagram: false, twitter: false, linkedin: false, facebook: false });
    setExpandedTexts({ instagram: false, twitter: false, linkedin: false, facebook: false });
  };

  const deleteHistoryItem = (e, id) => {
    e.stopPropagation();
    if (!dbRef.current) return;

    const transaction = dbRef.current.transaction(["postsHistory"], "readwrite");
    const store = transaction.objectStore("postsHistory");
    const request = store.delete(id);

    request.onsuccess = () => {
      loadHistoryFromDB();
    };
  };

  // --- Formatting Helpers ---
  const formatNumber = (num) => {
    if (num >= 1000000) return (num / 1000000).toFixed(1).replace(/\.0$/, '') + 'M';
    if (num >= 1000) return (num / 1000).toFixed(1).replace(/\.0$/, '') + 'K';
    return num.toLocaleString();
  };

  const formatNumberCommas = (num) => parseInt(num).toLocaleString();

  const resetAll = () => {
    setProfiles([
      {
        id: "personal",
        type: "personal",
        name: "Titas Ghosh",
        handle: "thetitasghosh",
        headline: "Lead UI/UX Designer & Frontend Advocate | Building the future of web interfaces",
        avatar: "/profile.png",
        verified: true
      },
      {
        id: "business",
        type: "business",
        name: "Studio Chroma",
        handle: "chroma_studio",
        headline: "Digital Product Studio crafting elite mobile and web products.",
        avatar: "https://images.unsplash.com/photo-1572044162444-ad60f128bde3?auto=format&fit=crop&w=150&h=150&q=80",
        verified: true
      }
    ]);
    setActiveProfileIndex(0);
    
    setInstagramText("");
    setTwitterText("");
    setLinkedinText("");
    setFacebookText("");

    setClampLimits({ instagram: 120, twitter: 280, linkedin: 180, facebook: 220 });
    setClampEnabled({ instagram: true, twitter: false, linkedin: true, facebook: true });

    setLikes(1240);
    setComments(84);
    setReposts(32);
    setViews(48200);
    setUploadedImages([]);
    setIgActiveSlide(0);
    setIsLiked({ instagram: false, twitter: false, linkedin: false, facebook: false });
    setExpandedTexts({ instagram: false, twitter: false, linkedin: false, facebook: false });
  };

  // --- Export PNG ---
  const exportCard = async (platform, captureId) => {
    const targetEl = document.getElementById(captureId);
    if (!targetEl) return;

    try {
      const html2canvas = (await import("html2canvas")).default;
      const canvas = await html2canvas(targetEl, {
        useCORS: true,
        allowTaint: true,
        scale: 2,
        backgroundColor: null,
        scrollX: 0,
        scrollY: 0
      });
      const link = document.createElement("a");
      link.download = `preview_${platform}_${Date.now()}.png`;
      link.href = canvas.toDataURL("image/png");
      link.click();
    } catch (err) {
      console.error("Export failed", err);
    }
  };

  const handleToggleLike = (platform) => {
    setIsLiked(prev => ({
      ...prev,
      [platform]: !prev[platform]
    }));
  };

  const handleToggleTheme = (platform) => {
    setCardThemes(prev => ({
      ...prev,
      [platform]: prev[platform] === "light" ? "dark" : "light"
    }));
  };

  const handleToggleExpand = (platform, expanded) => {
    setExpandedTexts(prev => ({
      ...prev,
      [platform]: expanded
    }));
  };

  const activeProfile = profiles[activeProfileIndex] || profiles[0] || {};

  return (
    <div className="app-container">
      {/* Sidebar Controls */}
      <Sidebar
        profiles={profiles}
        setProfiles={setProfiles}
        activeProfileIndex={activeProfileIndex}
        setActiveProfileIndex={setActiveProfileIndex}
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
        uploadedImages={uploadedImages}
        setUploadedImages={setUploadedImages}
        isDragOver={isDragOver}
        setIsDragOver={setIsDragOver}
        igActiveSlide={igActiveSlide}
        setIgActiveSlide={setIgActiveSlide}
        likes={likes}
        setLikes={setLikes}
        comments={comments}
        setComments={setComments}
        reposts={reposts}
        setReposts={setReposts}
        views={views}
        setViews={setViews}
        historyList={historyList}
        onSavePost={savePostToHistory}
        onLoadItem={loadHistoryItem}
        onDeleteItem={deleteHistoryItem}
        builderTheme={builderTheme}
        setBuilderTheme={setBuilderTheme}
        onResetAll={resetAll}
        formatNumber={formatNumber}
      />

      {/* Main Workspace Preview area */}
      <main className="preview-area">
        <header className="preview-toolbar">
          <h2>Post Previews</h2>
          <div className="toolbar-actions">
            <div className="filter-pills">
              {["all", "instagram", "twitter", "linkedin", "facebook"].map(filter => (
                <button 
                  key={filter} 
                  onClick={() => setActiveFilter(filter)} 
                  className={`pill ${activeFilter === filter ? "active" : ""}`}
                >
                  {filter === "all" ? "All Platforms" : filter === "twitter" ? "Twitter / X" : filter.charAt(0).toUpperCase() + filter.slice(1)}
                </button>
              ))}
            </div>
          </div>
        </header>

        {/* Previews Feed Grid */}
        <PreviewsGrid
          activeFilter={activeFilter}
          profileAvatar={activeProfile.avatar}
          profileName={activeProfile.name}
          profileHandle={activeProfile.handle}
          profileHeadline={activeProfile.headline}
          showVerified={activeProfile.verified}
          instagramText={instagramText}
          twitterText={twitterText}
          linkedinText={linkedinText}
          facebookText={facebookText}
          uploadedImages={uploadedImages}
          likes={likes}
          comments={comments}
          reposts={reposts}
          views={views}
          isLiked={isLiked}
          onToggleLike={handleToggleLike}
          cardThemes={cardThemes}
          onToggleTheme={handleToggleTheme}
          exportCard={exportCard}
          clampLimits={clampLimits}
          clampEnabled={clampEnabled}
          expandedTexts={expandedTexts}
          onToggleExpand={handleToggleExpand}
          igFit={igFit}
          onToggleFit={() => setIgFit(prev => prev === "cover" ? "contain" : "cover")}
          igActiveSlide={igActiveSlide}
          setIgActiveSlide={setIgActiveSlide}
          formatNumber={formatNumber}
          formatNumberCommas={formatNumberCommas}
        />
      </main>
    </div>
  );
}
