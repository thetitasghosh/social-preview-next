"use client";

import React from "react";
import { BarChart2 } from "lucide-react";
import NumberInput from "../ui/NumberInput";

export default function EngagementStats({
  likes,
  setLikes,
  comments,
  setComments,
  reposts,
  setReposts,
  views,
  setViews
}) {
  return (
    <section className="sidebar-section">
      <h3>
        <BarChart2 /> Engagement Stats
      </h3>
      <div className="grid-2-col">
        <NumberInput 
          label="Likes" 
          value={likes} 
          onChange={setLikes} 
        />
        <NumberInput 
          label="Comments" 
          value={comments} 
          onChange={setComments} 
        />
        <NumberInput 
          label="Reposts" 
          value={reposts} 
          onChange={setReposts} 
        />
        <NumberInput 
          label="Views (Twitter)" 
          value={views} 
          onChange={setViews} 
        />
      </div>
    </section>
  );
}
