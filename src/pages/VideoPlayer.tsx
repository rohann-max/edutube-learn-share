import { motion } from "framer-motion";
import { useParams, Link } from "react-router-dom";
import { Clock, Eye, ThumbsUp, Share2 } from "lucide-react";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";

const videoData: Record<string, {
  title: string;
  description: string;
  videoUrl: string;
  views: string;
  likes: string;
  duration: string;
}> = {
  "1": {
    title: "Introduction to React Hooks",
    description: "In this comprehensive tutorial, we'll explore the fundamentals of React Hooks and how they revolutionize the way we write React components. You'll learn about useState, useEffect, and custom hooks, along with best practices for implementing them in your projects.",
    videoUrl: "https://commondatastorage.googleapis.com/gtv-videos-bucket/sample/BigBuckBunny.mp4",
    views: "15K",
    likes: "1.2K",
    duration: "12:34",
  },
};

const relatedVideos = [
  {
    id: 2,
    title: "Advanced TypeScript Patterns",
    thumbnail: "https://images.unsplash.com/photo-1516116216624-53e697fedbea?w=300&h=169&fit=crop",
    duration: "18:45",
  },
  {
    id: 3,
    title: "CSS Grid Layout Mastery",
    thumbnail: "https://images.unsplash.com/photo-1507721999472-8ed4421c4af2?w=300&h=169&fit=crop",
    duration: "15:20",
  },
  {
    id: 4,
    title: "Node.js Best Practices",
    thumbnail: "https://images.unsplash.com/photo-1627398242454-45a1465c2479?w=300&h=169&fit=crop",
    duration: "20:15",
  },
];

const VideoPlayer = () => {
  const { id } = useParams();
  const videoId = (id && id in videoData) ? id : "1";
  const video = videoData[videoId];

  return (
    <div className="min-h-screen flex flex-col">
      <Navbar />
      
      <motion.main
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        exit={{ opacity: 0, y: -20 }}
        transition={{ duration: 0.3 }}
        className="flex-1 container mx-auto px-4 py-8"
      >
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          {/* Main Video Section */}
          <div className="lg:col-span-2 space-y-4">
            <div className="bg-background rounded-lg overflow-hidden shadow-lg">
              <video
                controls
                className="w-full aspect-video bg-muted"
                poster="https://images.unsplash.com/photo-1633356122544-f134324a6cee?w=800&h=450&fit=crop"
              >
                <source src={video.videoUrl} type="video/mp4" />
                Your browser does not support the video tag.
              </video>
            </div>

            <div>
              <h1 className="text-2xl font-bold text-foreground mb-4">{video.title}</h1>
              
              <div className="flex flex-wrap items-center gap-4 mb-4 text-sm text-muted-foreground">
                <div className="flex items-center gap-1">
                  <Eye className="h-4 w-4" />
                  <span>{video.views} views</span>
                </div>
                <div className="flex items-center gap-1">
                  <Clock className="h-4 w-4" />
                  <span>{video.duration}</span>
                </div>
              </div>

              <div className="flex gap-2 mb-6">
                <Button variant="outline" size="sm">
                  <ThumbsUp className="h-4 w-4 mr-2" />
                  {video.likes}
                </Button>
                <Button variant="outline" size="sm">
                  <Share2 className="h-4 w-4 mr-2" />
                  Share
                </Button>
              </div>

              <Card>
                <CardHeader>
                  <CardTitle>Description</CardTitle>
                </CardHeader>
                <CardContent>
                  <p className="text-muted-foreground leading-relaxed">
                    {video.description}
                  </p>
                </CardContent>
              </Card>
            </div>
          </div>

          {/* Related Videos Sidebar */}
          <div className="space-y-4">
            <h2 className="text-xl font-bold text-foreground">Related Videos</h2>
            
            {relatedVideos.map((relatedVideo, index) => (
              <motion.div
                key={relatedVideo.id}
                initial={{ opacity: 0, x: 20 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ duration: 0.3, delay: index * 0.1 }}
              >
                <Link to={`/video/${relatedVideo.id}`}>
                  <Card className="hover:shadow-md transition-shadow cursor-pointer group">
                    <CardContent className="p-0">
                      <div className="flex gap-3 p-3">
                        <div className="relative flex-shrink-0">
                          <img
                            src={relatedVideo.thumbnail}
                            alt={relatedVideo.title}
                            className="w-40 h-24 object-cover rounded group-hover:opacity-90 transition-opacity"
                          />
                          <div className="absolute bottom-1 right-1 bg-background/90 px-1.5 py-0.5 rounded text-xs font-medium">
                            {relatedVideo.duration}
                          </div>
                        </div>
                        <div className="flex-1 min-w-0">
                          <CardDescription className="line-clamp-2 font-medium text-foreground group-hover:text-primary transition-colors">
                            {relatedVideo.title}
                          </CardDescription>
                        </div>
                      </div>
                    </CardContent>
                  </Card>
                </Link>
              </motion.div>
            ))}
          </div>
        </div>
      </motion.main>

      <Footer />
    </div>
  );
};

export default VideoPlayer;
