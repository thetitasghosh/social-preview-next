"use client";

import React, { useState, useEffect, useRef } from "react";
import { 
  Sparkles, Camera, UploadCloud, RotateCcw, Sun, Moon, 
  Download, BadgeCheck, Eye, MessageSquare, Repeat, Heart, 
  ThumbsUp, Send, Bookmark, MoreHorizontal, ChevronLeft, 
  ChevronRight, Globe, Users, X, LayoutTemplate, User, 
  FileText, Image as ImageIcon, BarChart2, Save, History, 
  GripHorizontal, ArrowLeftRight
} from "lucide-react";

export default function Home() {
  // --- States ---
  const [profileName, setProfileName] = useState("Titas Ghosh");
  const [profileHandle, setProfileHandle] = useState("thetitasghosh");
  const [profileHeadline, setProfileHeadline] = useState("Lead UI/UX Designer & Frontend Advocate | Building the future of web interfaces");
  const [profileAvatar, setProfileAvatar] = useState("/profile.png");
  const [showVerified, setShowVerified] = useState(true);
  const [postText, setPostText] = useState("");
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
  
  // Drag and drop border highlight for dropzone
  const [isDragOver, setIsDragOver] = useState(false);
  
  // Post History lists from IndexedDB
  const [historyList, setHistoryList] = useState([]);

  // File Refs
  const fileInputRef = useRef(null);
  const avatarInputRef = useRef(null);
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

  // Predefined Presets
  const presets = {
    product: {
      name: "Acme Analytics",
      handle: "acme_hq",
      headline: "The modern data platform for high-growth tech teams.",
      avatar: "https://images.unsplash.com/photo-1618005182384-a83a8bd57fbe?auto=format&fit=crop&w=150&h=150&q=80",
      verified: true,
      text: "🚀 Introducing Acme Dashboard v2.0!\n\nWe've completely re-engineered our charts, added lightning-fast multi-region databases, and designed a stunning dark mode standard out of the box.\n\nRead the full release notes in our bio or try it free today at acme.co/launch.",
      likes: 2450,
      comments: 182,
      reposts: 94,
      views: 124000,
      images: [
        "https://images.unsplash.com/photo-1551288049-bebda4e38f71?auto=format&fit=crop&w=800&q=80",
        "https://images.unsplash.com/photo-1460925895917-afdab827c52f?auto=format&fit=crop&w=800&q=80",
        "https://images.unsplash.com/photo-1504868584819-f8e8b4b6d7e3?auto=format&fit=crop&w=800&q=80"
      ]
    },
    career: {
      name: "Titas Ghosh",
      handle: "thetitasghosh",
      headline: "Lead UI/UX Designer & Frontend Advocate | Building the future of web interfaces",
      avatar: "/profile.png",
      verified: false,
      text: "I’m happy to share that I’m starting a new position as Lead UI/UX Designer at Google! 🎉\n\nI want to extend my deepest gratitude to my former team at Stripe for three incredible years of building the world's finest developer tools. Excited for this next chapter in design systems and search experience!",
      likes: 8530,
      comments: 490,
      reposts: 12,
      views: 75000,
      images: [
        "https://images.unsplash.com/photo-1497366216548-37526070297c?auto=format&fit=crop&w=800&q=80",
        "https://images.unsplash.com/photo-1522071820081-009f0129c71c?auto=format&fit=crop&w=800&q=80"
      ]
    },
    design: {
      name: "Studio Chroma",
      handle: "chroma_studio",
      headline: "Digital Product Studio crafting elite mobile & web products.",
      avatar: "https://images.unsplash.com/photo-1572044162444-ad60f128bde3?auto=format&fit=crop&w=150&h=150&q=80",
      verified: true,
      text: "Which UI aesthetic wins for SaaS? ✨\n\n1️⃣ Glassmorphism (Frosted glass + vibrant ambient highlights)\n2️⃣ Bento Grid (Structured layouts with clean card divisions)\n3️⃣ Neobrutalism (High-contrast, bold lines, offset shadows)\n\nComment your thoughts below! 👇 We are currently running an audit on user feedback trends and would love to hear which visual identity works best for high-retention enterprise tools.",
      likes: 642,
      comments: 201,
      reposts: 15,
      views: 18400,
      images: [
        "https://images.unsplash.com/photo-1507238691740-187a5b1d37b8?auto=format&fit=crop&w=800&q=80",
        "https://images.unsplash.com/photo-1541462608141-ad4979e408c9?auto=format&fit=crop&w=800&q=80",
        "https://images.unsplash.com/photo-1586717791821-3f44a563fa4c?auto=format&fit=crop&w=800&q=80",
        "https://images.unsplash.com/photo-1531403009284-440f080d1e12?auto=format&fit=crop&w=800&q=80"
      ]
    },
    travel: {
      name: "Marcus Wander",
      handle: "marcus_travels",
      headline: "Travel Photographer & Cinematographer | Wandering the peaks",
      avatar: "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?auto=format&fit=crop&w=150&h=150&q=80",
      verified: false,
      text: "Lost in the valleys of Switzerland. 🏔️✨ There is nothing quite like waking up at 5:00 AM to watch the morning sun paint the peaks in gold. Grateful for this moment and the absolute serenity of these beautiful alpine passes.",
      likes: 12400,
      comments: 312,
      reposts: 420,
      views: 96000,
      images: [
        "https://images.unsplash.com/photo-1464822759023-fed622ff2c3b?auto=format&fit=crop&w=800&q=80",
        "https://images.unsplash.com/photo-1470071459604-3b5ec3a7fe05?auto=format&fit=crop&w=800&q=80",
        "https://images.unsplash.com/photo-1501785888041-af3ef285b470?auto=format&fit=crop&w=800&q=80",
        "https://images.unsplash.com/photo-1472214222541-d510753a4907?auto=format&fit=crop&w=800&q=80",
        "https://images.unsplash.com/photo-1447752875215-b2761acb3c5d?auto=format&fit=crop&w=800&q=80"
      ]
    }
  };

  // --- IndexedDB Logic ---
  const savePostToHistory = () => {
    if (!dbRef.current) return;
    
    const record = {
      date: new Date().toLocaleDateString(),
      time: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
      name: profileName,
      handle: profileHandle,
      headline: profileHeadline,
      avatar: profileAvatar,
      verified: showVerified,
      text: postText,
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

  const loadHistoryFromDB = () => {
    if (!dbRef.current) return;

    const transaction = dbRef.current.transaction(["postsHistory"], "readonly");
    const store = transaction.objectStore("postsHistory");
    const request = store.getAll();

    request.onsuccess = (event) => {
      // Sort reverse chronological
      const sorted = event.target.result.reverse();
      setHistoryList(sorted);
    };
  };

  const loadHistoryItem = (item) => {
    setProfileName(item.name);
    setProfileHandle(item.handle);
    setProfileHeadline(item.headline);
    setShowVerified(item.verified);
    setPostText(item.text);
    setLikes(item.likes);
    setComments(item.comments);
    setReposts(item.reposts);
    setViews(item.views);
    setProfileAvatar(item.avatar);
    setUploadedImages([...item.images]);
    setIgActiveSlide(0);

    // Reset interactions
    setIsLiked({ instagram: false, twitter: false, linkedin: false, facebook: false });
    setExpandedTexts({ instagram: false, twitter: false, linkedin: false, facebook: false });
  };

  const deleteHistoryItem = (e, id) => {
    e.stopPropagation(); // Avoid loading the item on click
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

  // --- Presets / Reset Actions ---
  const applyPreset = (presetName) => {
    const data = presets[presetName];
    if (!data) return;
    
    // Kept profile info sticky (profileName, profileHandle, profileHeadline, showVerified, profileAvatar are not changed)
    setPostText(data.text);
    setLikes(data.likes);
    setComments(data.comments);
    setReposts(data.reposts);
    setViews(data.views);
    setUploadedImages([...data.images]);
    setIgActiveSlide(0);

    // Reset interaction states
    setIsLiked({ instagram: false, twitter: false, linkedin: false, facebook: false });
    setExpandedTexts({ instagram: false, twitter: false, linkedin: false, facebook: false });
  };

  const resetAll = () => {
    setProfileName("Titas Ghosh");
    setProfileHandle("thetitasghosh");
    setProfileHeadline("Lead UI/UX Designer & Frontend Advocate | Building the future of web interfaces");
    setShowVerified(true);
    setPostText("");
    setLikes(1240);
    setComments(84);
    setReposts(32);
    setViews(48200);
    setProfileAvatar("/profile.png");
    setUploadedImages([]);
    setIgActiveSlide(0);
    setIsLiked({ instagram: false, twitter: false, linkedin: false, facebook: false });
    setExpandedTexts({ instagram: false, twitter: false, linkedin: false, facebook: false });
  };

  // --- Image Upload Handlers ---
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

  const handleAvatarChange = (e) => {
    const file = e.target.files[0];
    if (file && file.type.startsWith("image/")) {
      const reader = new FileReader();
      reader.onload = (event) => {
        setProfileAvatar(event.target.result);
      };
      reader.readAsDataURL(file);
    }
  };

  const removeUploadedImage = (index) => {
    setUploadedImages(prev => prev.filter((_, idx) => idx !== index));
    if (igActiveSlide >= uploadedImages.length - 1 && igActiveSlide > 0) {
      setIgActiveSlide(uploadedImages.length - 2);
    }
  };

  // --- Drag and Drop Thumbnail Reordering ---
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
    setIgActiveSlide(0); // Reset IG index to avoid bounds overflow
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

  // --- Truncation Link Logic ---
  const renderTextContent = (platform, limit) => {
    const defaultTexts = {
      instagram: "This is where your Instagram caption will go. Highlight your visual post, add emojis, and hashtags! ✨ #visual #design #uiux #aesthetic",
      twitter: "This is a live preview of a Tweet. Short, punchy, and modern! Add links and up to 4 images below. 🚀 #buildinpublic",
      linkedin: "Hello network! I am thrilled to share our latest project development updates. Designing high-fidelity layout systems really changes the perspective on content presentation. What are your thoughts on modern UI designs?",
      facebook: "Check out how this post looks on Facebook. Bring rich layouts, multiple images, and engaging captions together!"
    };

    const text = postText.trim() === "" ? defaultTexts[platform] : postText;
    
    if (expandedTexts[platform] || text.length <= limit) {
      return (
        <span dangerouslySetInnerHTML={{ __html: text.replace(/\n/g, "<br>") }} />
      );
    }

    return (
      <>
        <span dangerouslySetInnerHTML={{ __html: text.slice(0, limit).replace(/\n/g, "<br>") }} />
        ...{" "}
        <span 
          className="see-more-link" 
          onClick={() => setExpandedTexts(prev => ({ ...prev, [platform]: true }))}
        >
          see more
        </span>
      </>
    );
  };

  // --- Active Likes Calculation ---
  const getLikesCount = (platform, commas = false) => {
    const baseLikes = likes + (isLiked[platform] ? 1 : 0);
    return commas ? formatNumberCommas(baseLikes) : formatNumber(baseLikes);
  };

  // --- Dynamic Grid collages UI ---
  const renderGridImages = (platform) => {
    const count = uploadedImages.length;
    if (count === 0) return null;

    if (platform === "twitter") {
      const displayCount = Math.min(count, 4);
      return (
        <div className={`x-collage-grid x-grid-${displayCount}`}>
          {uploadedImages.slice(0, displayCount).map((src, i) => (
            <img key={i} src={src} className="x-collage-img" alt="X Media" />
          ))}
        </div>
      );
    }

    if (platform === "linkedin") {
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
    }

    if (platform === "facebook") {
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
    }
  };

  // --- Formatted Handles ---
  const cleanHandle = profileHandle.toLowerCase().replace(/[^a-z0-9_.]/g, '');

  return (
    <div className="app-container">
      {/* Sidebar Inputs */}
      <aside className="sidebar">
        <div className="sidebar-header">
          <div className="logo-area">
            <Sparkles className="logo-icon" />
            <h1>SocialPreview<span>Pro</span></h1>
          </div>
          <p className="subtitle">Craft & visualize posts across platforms</p>
        </div>

        <div className="sidebar-scroll">
          {/* Post Presets */}
          <section className="sidebar-section">
            <h3><LayoutTemplate /> Post Presets</h3>
            <div className="presets-grid">
              <button onClick={() => applyPreset("product")} className="preset-btn">Launch</button>
              <button onClick={() => applyPreset("career")} className="preset-btn">Career Update</button>
              <button onClick={() => applyPreset("design")} className="preset-btn">Design UI/UX</button>
              <button onClick={() => applyPreset("travel")} className="preset-btn">Vlog / Travel</button>
            </div>
          </section>

          {/* Profile Details */}
          <section className="sidebar-section">
            <h3><User /> Profile Info</h3>
            <div className="input-group-row">
              <div className="avatar-uploader">
                <label onClick={() => avatarInputRef.current.click()} className="avatar-label">
                  <img src={profileAvatar} alt="Avatar" />
                  <span className="upload-overlay"><Camera /></span>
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
                  <label>Full Name</label>
                  <input type="text" value={profileName} onChange={(e) => setProfileName(e.target.value)} />
                </div>
                <div className="input-field">
                  <label>Username / Handle</label>
                  <input type="text" value={profileHandle} onChange={(e) => setProfileHandle(e.target.value)} />
                </div>
              </div>
            </div>
            <div className="input-field">
              <label>Bio / Title (LinkedIn / Twitter)</label>
              <input type="text" value={profileHeadline} onChange={(e) => setProfileHeadline(e.target.value)} />
            </div>
            <div className="checkbox-row">
              <label className="custom-checkbox">
                <input type="checkbox" checked={showVerified} onChange={(e) => setShowVerified(e.target.checked)} />
                <span className="checkmark"></span>
                Show Verified Badge
              </label>
            </div>
          </section>

          {/* Post content */}
          <section className="sidebar-section">
            <h3><FileText /> Post Content</h3>
            <div className="input-field">
              <label>Text Body</label>
              <textarea 
                rows="5" 
                value={postText} 
                onChange={(e) => setPostText(e.target.value)} 
                placeholder="What would you like to share?"
              />
              <div className="char-counters">
                <span id="counter-generic">Chars: {postText.length}</span>
                <span id="counter-twitter" style={{ color: postText.length > 280 ? "var(--danger)" : "var(--text-muted)" }}>
                  X (Twitter): {postText.length}/280
                </span>
              </div>
            </div>
          </section>

          {/* Media Attachments */}
          <section className="sidebar-section">
            <h3><ImageIcon /> Media Attachment</h3>
            <div 
              className={`upload-dropzone ${isDragOver ? "dragover" : ""}`}
              onClick={() => fileInputRef.current.click()}
              onDragOver={(e) => { e.preventDefault(); setIsDragOver(true); }}
              onDragLeave={() => setIsDragOver(false)}
              onDrop={handleDrop}
            >
              <UploadCloud className="upload-icon" />
              <p>Drag & drop images here or <span>browse</span></p>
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

          {/* Stats details */}
          <section className="sidebar-section">
            <h3><BarChart2 /> Engagement Stats</h3>
            <div className="grid-2-col">
              <div className="input-field">
                <label>Likes</label>
                <input type="number" value={likes} onChange={(e) => setLikes(Number(e.target.value))} />
              </div>
              <div className="input-field">
                <label>Comments</label>
                <input type="number" value={comments} onChange={(e) => setComments(Number(e.target.value))} />
              </div>
              <div className="input-field">
                <label>Reposts</label>
                <input type="number" value={reposts} onChange={(e) => setReposts(Number(e.target.value))} />
              </div>
              <div className="input-field">
                <label>Views (Twitter)</label>
                <input type="number" value={views} onChange={(e) => setViews(Number(e.target.value))} />
              </div>
            </div>
          </section>

          {/* History Section (IndexedDB) */}
          <section className="sidebar-section">
            <h3 className="flex justify-between items-center w-full">
              <span className="flex items-center gap-2"><History size={14} /> Saved History</span>
              <button 
                onClick={savePostToHistory} 
                className="text-[10px] bg-accent-primary hover:bg-accent-hover text-white py-1 px-2.5 rounded flex items-center gap-1 font-bold cursor-pointer"
              >
                <Save size={10} /> Save Post
              </button>
            </h3>
            
            <div className="flex flex-col gap-2 max-h-[220px] overflow-y-auto pr-1">
              {historyList.length === 0 ? (
                <p className="text-xs text-muted italic text-center py-4">No saved history yet.</p>
              ) : (
                historyList.map((item) => (
                  <div 
                    key={item.id} 
                    onClick={() => loadHistoryItem(item)}
                    className="group history-card"
                  >
                    {/* Header: Time & Date Badge */}
                    <div className="flex justify-between items-center mr-6">
                      <span className="history-card-title">
                        {item.date} · {item.time}
                      </span>
                    </div>

                    {/* Styled Floating Delete Button */}
                    <button 
                      onClick={(e) => deleteHistoryItem(e, item.id)}
                      className="absolute top-3 right-3 opacity-0 group-hover:opacity-100 transition-all duration-200 text-slate-400 hover:text-danger hover:bg-danger/10 p-1.5 rounded-lg cursor-pointer"
                      title="Delete History Post"
                    >
                      <X size={12} />
                    </button>

                    {/* Profile Row */}
                    <div className="flex items-center gap-2">
                      <div className="h-7 w-7 avatar-wrapper">
                        <img 
                          src={item.avatar || "/profile.png"} 
                          alt="Mini avatar"
                        />
                      </div>
                      <div className="flex flex-col min-w-0">
                        <span className="history-card-author-name truncate leading-tight">
                          {item.name}
                        </span>
                        <span className="history-card-author-handle truncate">
                          @{item.handle.toLowerCase().replace(/[^a-z0-9_.]/g, '')}
                        </span>
                      </div>
                    </div>

                    {/* Post Text Snippet */}
                    <p className="history-card-text line-clamp-2 leading-relaxed pl-0.5">
                      {item.text.trim() === "" ? <span className="italic text-muted text-[10px]">(No post text)</span> : item.text}
                    </p>

                    {/* Micro Image Thumbnails */}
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

                    {/* Stats Icons Footer */}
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
                ))
              )}
            </div>
          </section>
        </div>

        {/* Sidebar Footer */}
        <div className="sidebar-footer">
          <button 
            onClick={() => setBuilderTheme(prev => prev === "dark" ? "light" : "dark")} 
            className="btn btn-secondary"
          >
            {builderTheme === "dark" ? <Sun /> : <Moon />}
            <span>Theme</span>
          </button>
          <button onClick={resetAll} className="btn btn-danger">
            <RotateCcw />
            <span>Reset Controls</span>
          </button>
        </div>
      </aside>

      {/* Main Preview Board */}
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
        <div className="previews-grid">
          
          {/* INSTAGRAM PREVIEW */}
          {(activeFilter === "all" || activeFilter === "instagram") && (
            <div className="preview-card-wrapper" data-platform="instagram">
              <div className="preview-card-header-actions">
                <span className="platform-badge ig-badge">Instagram</span>
                <div className="card-controls">
                  <button 
                    onClick={() => setIgFit(prev => prev === "cover" ? "contain" : "cover")}
                    title="Toggle crop fit: Square (1:1) vs Original aspect ratio"
                    className="text-[10px] font-bold px-2.5 rounded-full border border-builder flex items-center justify-center min-w-[64px] hover:bg-white/5 cursor-pointer text-secondary"
                  >
                    {igFit === "cover" ? "1:1 Crop" : "Original"}
                  </button>
                  <button 
                    onClick={() => setCardThemes(prev => ({ ...prev, instagram: prev.instagram === "light" ? "dark" : "light" }))}
                  >
                    {cardThemes.instagram === "light" ? <Moon size={14} /> : <Sun size={14} />}
                  </button>
                  <button onClick={() => exportCard("instagram", "ig-capture-target")}><Download size={14} /></button>
                </div>
              </div>
              
              <div className={`instagram-card social-card ${cardThemes.instagram}-theme`} id="ig-capture-target">
                <div className="ig-card-header">
                  <div className="ig-avatar avatar-wrapper">
                    <img src={profileAvatar} alt="Avatar" />
                  </div>
                  <div className="ig-header-text">
                    <span className="ig-username">
                      {cleanHandle}
                      {showVerified && <span className="ig-verified-icon ml-1"><BadgeCheck size={14} fill="#0095f6" color="#fff" /></span>}
                    </span>
                  </div>
                  <button className="ig-more-btn"><MoreHorizontal size={18} /></button>
                </div>
                
                {/* Carousel container */}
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
                        <button onClick={() => setIgActiveSlide(prev => prev - 1)} className="carousel-nav-btn prev">
                          <ChevronLeft size={16} />
                        </button>
                      )}
                      {igActiveSlide < uploadedImages.length - 1 && (
                        <button onClick={() => setIgActiveSlide(prev => prev + 1)} className="carousel-nav-btn next">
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
                      onClick={() => setIsLiked(prev => ({ ...prev, instagram: !prev.instagram }))}
                      className={`ig-action-icon ${isLiked.instagram ? "active-like" : ""}`}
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
                  <div className="ig-likes">{getLikesCount("instagram", true)} likes</div>
                  <div className="ig-caption-block">
                    <span className="ig-caption-username">{cleanHandle}</span>
                    <span className="ig-caption-text">{renderTextContent("instagram", 120)}</span>
                  </div>
                  <div className="ig-comments-prompt">View all {formatNumber(comments)} comments</div>
                  <div className="ig-time">1 DAY AGO</div>
                </div>
              </div>
            </div>
          )}

          {/* TWITTER / X PREVIEW */}
          {(activeFilter === "all" || activeFilter === "twitter") && (
            <div className="preview-card-wrapper" data-platform="twitter">
              <div className="preview-card-header-actions">
                <span className="platform-badge twitter-badge">Twitter / X</span>
                <div className="card-controls">
                  <button 
                    onClick={() => setCardThemes(prev => ({ ...prev, twitter: prev.twitter === "light" ? "dark" : "light" }))}
                  >
                    {cardThemes.twitter === "light" ? <Moon size={14} /> : <Sun size={14} />}
                  </button>
                  <button onClick={() => exportCard("twitter", "twitter-capture-target")}><Download size={14} /></button>
                </div>
              </div>

              <div className={`twitter-card social-card ${cardThemes.twitter}-theme`} id="twitter-capture-target">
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
                        {showVerified && <span className="x-verified-icon"><BadgeCheck size={14} fill="#1d9bf0" color={cardThemes.twitter === "light" ? "#fff" : "#000"} /></span>}
                        <span className="x-handle">@{cleanHandle}</span>
                        <span className="x-dot">·</span>
                        <span className="x-time">2h</span>
                      </div>
                      <button className="x-more-btn"><MoreHorizontal size={16} /></button>
                    </div>
                    
                    <div className="x-post-body">
                      <p className="x-text">{renderTextContent("twitter", 10000)}</p>
                      
                      {uploadedImages.length > 0 && (
                        <div className="x-media-container">
                          {renderGridImages("twitter")}
                        </div>
                      )}
                    </div>

                    <div className="x-actions-row">
                      <button className="x-action"><MessageSquare size={16} /><span>{formatNumber(comments)}</span></button>
                      <button className="x-action action-repost"><Repeat size={16} /><span>{formatNumber(reposts)}</span></button>
                      <button 
                        onClick={() => setIsLiked(prev => ({ ...prev, twitter: !prev.twitter }))}
                        className={`x-action action-like ${isLiked.twitter ? "active-like" : ""}`}
                      >
                        <Heart size={16} />
                        <span>{getLikesCount("twitter")}</span>
                      </button>
                      <button className="x-action"><Eye size={16} /><span>{formatNumber(views)}</span></button>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          )}

          {/* LINKEDIN PREVIEW */}
          {(activeFilter === "all" || activeFilter === "linkedin") && (
            <div className="preview-card-wrapper" data-platform="linkedin">
              <div className="preview-card-header-actions">
                <span className="platform-badge linkedin-badge">LinkedIn</span>
                <div className="card-controls">
                  <button 
                    onClick={() => setCardThemes(prev => ({ ...prev, linkedin: prev.linkedin === "light" ? "dark" : "light" }))}
                  >
                    {cardThemes.linkedin === "light" ? <Moon size={14} /> : <Sun size={14} />}
                  </button>
                  <button onClick={() => exportCard("linkedin", "linkedin-capture-target")}><Download size={14} /></button>
                </div>
              </div>

              <div className={`linkedin-card social-card ${cardThemes.linkedin}-theme`} id="linkedin-capture-target">
                <div className="li-header">
                  <div className="li-avatar avatar-wrapper">
                    <img src={profileAvatar} alt="Avatar" />
                  </div>
                  <div className="li-header-info">
                    <div className="li-name-row">
                      <span className="li-name">{profileName}</span>
                      <span className="li-degree">· 1st</span>
                    </div>
                    <span className="li-headline">{profileHeadline}</span>
                    <span className="li-time-row">
                      <span className="li-time">2h ·</span>
                      <Globe className="li-globe" />
                    </span>
                  </div>
                  <button className="li-options-btn"><MoreHorizontal size={18} /></button>
                </div>

                <div className="li-content">
                  <p className="li-text">{renderTextContent("linkedin", 180)}</p>
                </div>

                {uploadedImages.length > 0 && (
                  <div className="li-media-container">
                    {renderGridImages("linkedin")}
                  </div>
                )}

                <div className="li-social-counts">
                  <div className="li-reactions">
                    <span className="li-reaction-icons">
                      <span className="li-icon-holder blue"><ThumbsUp size={10} /></span>
                      <span className="li-icon-holder red"><Heart size={10} /></span>
                    </span>
                    <span className="li-likes-count">{getLikesCount("linkedin", true)}</span>
                  </div>
                  <div className="li-comments-shares">
                    {formatNumber(comments)} comments · {formatNumber(reposts)} reposts
                  </div>
                </div>

                <div className="li-actions">
                  <button 
                    onClick={() => setIsLiked(prev => ({ ...prev, linkedin: !prev.linkedin }))}
                    className={`li-action-btn ${isLiked.linkedin ? "active-blue" : ""}`}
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
          )}

          {/* FACEBOOK PREVIEW */}
          {(activeFilter === "all" || activeFilter === "facebook") && (
            <div className="preview-card-wrapper" data-platform="facebook">
              <div className="preview-card-header-actions">
                <span className="platform-badge facebook-badge">Facebook</span>
                <div className="card-controls">
                  <button 
                    onClick={() => setCardThemes(prev => ({ ...prev, facebook: prev.facebook === "light" ? "dark" : "light" }))}
                  >
                    {cardThemes.facebook === "light" ? <Moon size={14} /> : <Sun size={14} />}
                  </button>
                  <button onClick={() => exportCard("facebook", "facebook-capture-target")}><Download size={14} /></button>
                </div>
              </div>

              <div className={`facebook-card social-card ${cardThemes.facebook}-theme`} id="facebook-capture-target">
                <div className="fb-header">
                  <div className="fb-avatar avatar-wrapper">
                    <img src={profileAvatar} alt="Avatar" />
                  </div>
                  <div className="fb-header-info">
                    <div className="fb-name-row">
                      <span className="fb-name">{profileName}</span>
                      {showVerified && <span className="fb-verified-icon"><BadgeCheck size={14} fill="#1877f2" color="#fff" /></span>}
                    </div>
                    <div className="fb-time-row">
                      <span>2 hrs ago · </span>
                      <Users className="fb-privacy-icon" />
                    </div>
                  </div>
                  <button className="fb-more-btn"><MoreHorizontal size={18} /></button>
                </div>

                <div className="fb-body">
                  <p className="fb-text">{renderTextContent("facebook", 220)}</p>
                </div>

                {uploadedImages.length > 0 && (
                  <div className="fb-media-container">
                    {renderGridImages("facebook")}
                  </div>
                )}

                <div className="fb-stats-row">
                  <div className="fb-likes">
                    <span className="fb-reactions-icons">
                      <span className="fb-icon blue"><ThumbsUp size={10} /></span>
                      <span className="fb-icon red"><Heart size={10} /></span>
                    </span>
                    {getLikesCount("facebook", true)}
                  </div>
                  <div className="fb-comments-shares">
                    {formatNumber(comments)} Comments · {formatNumber(reposts)} Shares
                  </div>
                </div>

                <div className="fb-actions">
                  <button 
                    onClick={() => setIsLiked(prev => ({ ...prev, facebook: !prev.facebook }))}
                    className={`fb-action-btn ${isLiked.facebook ? "active-fb" : ""}`}
                  >
                    <ThumbsUp size={16} /> Like
                  </button>
                  <button className="fb-action-btn"><MessageSquare size={16} /> Comment</button>
                  <button className="fb-action-btn"><Send size={16} /> Share</button>
                </div>
              </div>
            </div>
          )}

        </div>
      </main>
    </div>
  );
}
