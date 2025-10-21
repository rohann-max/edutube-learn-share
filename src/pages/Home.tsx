import { motion } from "framer-motion";
import { Link } from "react-router-dom";
import { Clock, Eye } from "lucide-react";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";

const mockVideos = [
  {
    id: 1,
    title: "Introduction to React Hooks",
    description: "Learn the fundamentals of React Hooks and how to use them effectively",
    thumbnail: "https://images.unsplash.com/photo-1633356122544-f134324a6cee?w=400&h=225&fit=crop",
    duration: "12:34",
    views: "15K",
  },
  {
    id: 2,
    title: "Advanced TypeScript Patterns",
    description: "Master advanced TypeScript techniques for scalable applications",
    thumbnail: "https://images.unsplash.com/photo-1516116216624-53e697fedbea?w=400&h=225&fit=crop",
    duration: "18:45",
    views: "22K",
  },
  {
    id: 3,
    title: "CSS Grid Layout Mastery",
    description: "Complete guide to building responsive layouts with CSS Grid",
    thumbnail: "https://images.unsplash.com/photo-1507721999472-8ed4421c4af2?w=400&h=225&fit=crop",
    duration: "15:20",
    views: "18K",
  },
  {
    id: 4,
    title: "Node.js Best Practices",
    description: "Industry-standard practices for building Node.js applications",
    thumbnail: "https://images.unsplash.com/photo-1627398242454-45a1465c2479?w=400&h=225&fit=crop",
    duration: "20:15",
    views: "30K",
  },
  {
    id: 5,
    title: "API Design Principles",
    description: "Learn how to design clean and maintainable RESTful APIs",
    thumbnail: "https://images.unsplash.com/photo-1555949963-aa79dcee981c?w=400&h=225&fit=crop",
    duration: "14:30",
    views: "12K",
  },
  {
    id: 6,
    title: "Database Optimization",
    description: "Optimize your database queries for better performance",
    thumbnail: "https://images.unsplash.com/photo-1544383835-bda2bc66a55d?w=400&h=225&fit=crop",
    duration: "16:50",
    views: "25K",
  },
];

const Home = () => {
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
        <div className="mb-8">
          <h1 className="text-3xl font-bold text-foreground mb-2">Educational Videos</h1>
          <p className="text-muted-foreground">Explore our collection of high-quality educational content</p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {mockVideos.map((video, index) => (
            <motion.div
              key={video.id}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.3, delay: index * 0.1 }}
            >
              <Link to={`/video/${video.id}`}>
                <Card className="h-full hover:shadow-lg transition-shadow cursor-pointer group">
                  <div className="relative overflow-hidden rounded-t-lg">
                    <img
                      src={video.thumbnail}
                      alt={video.title}
                      className="w-full h-48 object-cover group-hover:scale-105 transition-transform duration-300"
                    />
                    <div className="absolute bottom-2 right-2 bg-background/90 px-2 py-1 rounded text-xs font-medium flex items-center gap-1">
                      <Clock className="h-3 w-3" />
                      {video.duration}
                    </div>
                  </div>
                  <CardHeader>
                    <CardTitle className="line-clamp-2 group-hover:text-primary transition-colors">
                      {video.title}
                    </CardTitle>
                    <CardDescription className="line-clamp-2">
                      {video.description}
                    </CardDescription>
                  </CardHeader>
                  <CardContent>
                    <div className="flex items-center gap-1 text-sm text-muted-foreground">
                      <Eye className="h-4 w-4" />
                      <span>{video.views} views</span>
                    </div>
                  </CardContent>
                </Card>
              </Link>
            </motion.div>
          ))}
        </div>
      </motion.main>

      <Footer />
    </div>
  );
};

export default Home;
