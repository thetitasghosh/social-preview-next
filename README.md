# Social Preview Pro

Social Preview Pro is a high-fidelity, real-time social media post previewer built with Next.js, React, and Tailwind CSS. It allows content creators and developers to draft posts and preview exactly how they will appear across major platforms (Instagram, Twitter/X, LinkedIn, and Facebook) simultaneously.

## Features
- **Platform-Specific Inputs**: Separate text input areas for each social media description.
- **Dynamic Clamping Controls**: Customize and toggle character-based text clamping (truncation) for each platform, with interactive "see more" and "see less" states in the previews.
- **Interactive Previews**: View realistic layouts, themes, and dynamic image grids/carousels for each platform.
- **Persistent History**: Save draft posts with customized layouts and engagement statistics using IndexedDB.
- **Responsive Layout**: Modern, fluid, dark/light theme builder interface.

## Codebase Architecture & File Structure

The project has been refactored into a highly modular, component-based structure to ensure scalability, ease of testing, and maintainability:

```
src/
├── app/
│   ├── layout.js              # Root Layout, font setups, and metadata configuration
│   ├── globals.css            # Custom CSS tokens, resets, utility classes, and layout theme files
│   └── page.js                # Core page container holding application state
├── components/
│   ├── ui/                    # Reusable base interactive components
│   │   ├── Toggle.js          # Custom checkbox toggle
│   │   └── NumberInput.js     # Clean numeric input element
│   ├── controls/              # Sidebar input control forms
│   │   ├── Sidebar.js         # Container for all sidebar configuration controls
│   │   ├── Presets.js         # Pre-configured social template presets
│   │   ├── ProfileInfo.js     # User profile avatar, name, and headline handles
│   │   ├── PlatformInputs.js  # Platform-specific text fields & clamping limits
│   │   ├── EngagementStats.js # Likes, reposts, comments, views metrics
│   │   └── SavedHistory.js    # IndexedDB history drawer management
│   └── previews/              # High-fidelity mockups of social cards
│       ├── PreviewsGrid.js    # Multi-card workspace feed layout
│       ├── InstagramPreview.js# Instagram post carousel preview
│       ├── TwitterPreview.js  # Twitter / X thread card preview
│       ├── LinkedInPreview.js # LinkedIn update card preview
│       └── FacebookPreview.js # Facebook post card preview
```

## Running Locally

To run the development server:

```bash
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) with your browser to view the application.

## Developer Guidelines
- Build commands (`npm run build`) should not be executed without explicit user permission.
- Emojis are strictly banned in all files, pages, and components.
