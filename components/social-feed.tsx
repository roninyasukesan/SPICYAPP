"use client"

import { useState } from "react"
import { StoriesSection } from "@/components/stories-section"
import { PostCard } from "@/components/post-card"
import { CreatePost } from "@/components/create-post"
import { SocialSidebar } from "@/components/social-sidebar"
import { mockPosts } from "@/data/social"

export function SocialFeed() {
  const [posts, setPosts] = useState(mockPosts)

  return (
    <div className="container mx-auto px-4 py-8">
      <div className="grid grid-cols-1 lg:grid-cols-4 gap-8">
        {/* Main Feed */}
        <div className="lg:col-span-3 space-y-6">
          {/* Stories */}
          <StoriesSection />

          {/* Create Post */}
          <CreatePost />

          {/* Posts Feed */}
          <div className="space-y-6">
            {posts.map((post) => (
              <PostCard key={post.id} post={post} />
            ))}
          </div>
        </div>

        {/* Sidebar */}
        <div className="lg:col-span-1">
          <SocialSidebar />
        </div>
      </div>
    </div>
  )
}
