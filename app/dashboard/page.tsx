"use client";

import React, { useEffect, useState } from "react";
import { PageContainer } from "@/components/layout/PageContainer";
import { Card } from "@/components/ui/Card";
import { Button } from "@/components/ui/Button";
import { 
  BarChart3, 
  Users, 
  ExternalLink, 
  Plus, 
  Clock, 
  Trash2,
  Loader2,
  FolderOpen,
  Layout,
  Search,
  MoreVertical
} from "lucide-react";
import { ProtectedRoute } from "@/components/ProtectedRoute";
import { useAuth } from "@/components/AuthProvider";
import { useRouter } from "next/navigation";
import { useBuilderStore } from "@/store/useBuilderStore";
import { motion } from "framer-motion";

interface Project {
  id: string;
  project_name: string;
  preview_image?: string;
  created_at: string;
  updated_at: string;
}

export default function DashboardPage() {
  const { user } = useAuth();
  const router = useRouter();
  const { resetBuilder } = useBuilderStore();
  const [projects, setProjects] = useState<Project[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const [searchQuery, setSearchQuery] = useState("");

  const fetchProjects = React.useCallback(async () => {
    if (!user) return;
    try {
      const response = await fetch(`/api/projects/list?userId=${user.uid}`);
      const data = await response.json();
      setProjects(data);
    } catch (error) {
      console.error("Error fetching projects:", error);
    } finally {
      setIsLoading(false);
    }
  }, [user]);

  useEffect(() => {
    fetchProjects();
  }, [fetchProjects]);

  const handleDeleteProject = async (e: React.MouseEvent, projectId: string) => {
    e.stopPropagation();
    if (!confirm("Are you sure you want to delete this project?")) return;

    try {
      await fetch("/api/projects/delete", {
        method: "DELETE",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ projectId, userId: user?.uid })
      });
      setProjects(projects.filter(p => p.id !== projectId));
    } catch (error) {
      console.error("Delete error:", error);
    }
  };

  const stats = [
    { label: "Active Designs", value: projects.length.toString(), icon: Layout },
    { label: "Total Views", value: "0", icon: Users },
  ];

  const filteredProjects = projects.filter(p => 
    p.project_name.toLowerCase().includes(searchQuery.toLowerCase())
  );

  return (
    <ProtectedRoute>
      <PageContainer>
        <div className="max-w-7xl mx-auto">
          {/* Header Section */}
          <div className="flex flex-col md:flex-row md:items-end justify-between mb-12 gap-6">
            <div>
              <motion.h1 
                initial={{ opacity: 0, x: -20 }}
                animate={{ opacity: 1, x: 0 }}
                className="text-5xl font-black text-brand-nearblack tracking-tighter mb-2"
              >
                Welcome, {user?.email?.split('@')[0]}
              </motion.h1>
              <motion.p 
                initial={{ opacity: 0, x: -20 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: 0.1 }}
                className="text-gray-400 font-medium"
              >
                You have {projects.length} active designs in your workspace.
              </motion.p>
            </div>
            
            <div className="flex items-center gap-4">
               <div className="relative group">
                 <Search className="absolute left-4 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-400 group-focus-within:text-brand-nearblack transition-colors" />
                 <input 
                  type="text" 
                  placeholder="Search projects..."
                  className="pl-11 pr-4 py-2.5 bg-white/50 backdrop-blur-md border border-black/5 rounded-2xl focus:outline-none focus:ring-2 focus:ring-black/5 w-64 transition-all"
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                 />
               </div>
               <Button 
                onClick={() => {
                  resetBuilder();
                  router.push("/builder");
                }}
                className="gap-2 px-8 py-3 h-auto rounded-[1.2rem] shadow-2xl shadow-black/10 transition-all hover:scale-[1.02] active:scale-[0.98]"
              >
                <Plus className="w-5 h-5" /> New Design
              </Button>
            </div>
          </div>

          {/* Quick Stats */}
          <div className="flex gap-4 mb-12">
            {stats.map((stat, i) => (
              <motion.div 
                key={i}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: i * 0.1 }}
                className="px-6 py-4 rounded-3xl bg-white/40 border border-black/5 backdrop-blur-xl flex items-center gap-4 hover:bg-white/60 transition-colors cursor-default"
              >
                <div className="w-10 h-10 rounded-2xl bg-brand-sand flex items-center justify-center">
                   <stat.icon className="w-5 h-5 text-brand-nearblack" />
                </div>
                <div>
                   <p className="text-[10px] font-bold text-gray-400 uppercase tracking-[2px]">{stat.label}</p>
                   <p className="text-xl font-black text-brand-nearblack">{stat.value}</p>
                </div>
              </motion.div>
            ))}
          </div>

          {/* Projects Grid */}
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-8">
            {isLoading ? (
              [1, 2, 3, 4].map((n) => (
                <div key={n} className="h-[320px] rounded-[2.5rem] bg-black/[0.02] animate-pulse border border-black/5" />
              ))
            ) : filteredProjects.length === 0 ? (
              <div className="col-span-full py-20 flex flex-col items-center justify-center text-center">
                 <div className="w-20 h-20 rounded-[2rem] bg-black/5 flex items-center justify-center mb-6">
                    <FolderOpen className="w-10 h-10 text-gray-300" />
                 </div>
                 <h3 className="text-xl font-black text-brand-nearblack tracking-tight">No designs found</h3>
                 <p className="text-gray-400 mt-2 max-w-[280px] font-medium">Try searching for something else or create a new masterpiece.</p>
                 <Button 
                    onClick={() => {
                      resetBuilder();
                      router.push("/builder");
                    }}
                    className="mt-8 px-8 py-6 rounded-2xl shadow-xl shadow-black/5"
                 >
                    Create Your First Project
                 </Button>
              </div>
            ) : (
              filteredProjects.map((project, idx) => (
                <motion.div
                  key={project.id}
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: idx * 0.05 }}
                  onClick={() => router.push(`/builder?id=${project.id}`)}
                  className="group relative h-[340px] rounded-[2.5rem] border border-black/5 bg-white/40 hover:bg-white backdrop-blur-xl hover:shadow-[0_32px_64px_-16px_rgba(0,0,0,0.1)] transition-all duration-500 cursor-pointer overflow-hidden p-3"
                >
                  {/* Thumbnail Mockup */}
                  <div className="relative h-48 rounded-[2rem] bg-gradient-to-br from-brand-sand/30 via-brand-cream/20 to-brand-ivory/50 overflow-hidden border border-black/5 flex items-center justify-center group-hover:scale-[0.98] transition-transform duration-500">
                     <div className="absolute inset-0 design-grid opacity-[0.2]" />
                     
                     {project.preview_image ? (
                        <img 
                          src={project.preview_image} 
                          alt={project.project_name}
                          className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700"
                        />
                     ) : (
                        <Layout className="w-12 h-12 text-brand-darkgray opacity-10 group-hover:opacity-40 group-hover:scale-110 transition-all duration-700" />
                     )}
                     
                     {/* Hover Overlay Actions */}
                     <div className="absolute inset-0 bg-black/10 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center gap-3">
                        <Button 
                          size="sm" 
                          variant="glass" 
                          className="rounded-full px-6 py-4 h-auto shadow-2xl backdrop-blur-md border-white/40"
                        >
                          Edit Design
                        </Button>
                     </div>
                  </div>

                  {/* Project Info */}
                  <div className="px-5 py-6">
                    <div className="flex items-center justify-between mb-1">
                      <h3 className="font-black text-brand-nearblack text-xl tracking-tight truncate pr-4">{project.project_name}</h3>
                      <button 
                        onClick={(e) => {
                          e.stopPropagation();
                          // Could add a menu here
                        }}
                        className="p-2 hover:bg-black/5 rounded-full transition-colors"
                      >
                         <MoreVertical className="w-4 h-4 text-gray-400" />
                      </button>
                    </div>
                    
                    <div className="flex items-center justify-between mt-auto">
                       <div className="flex items-center gap-2 text-[10px] font-bold text-gray-400 uppercase tracking-widest">
                          <Clock className="w-3 h-3" />
                          <span>{new Date(project.updated_at).toLocaleDateString()}</span>
                       </div>
                       
                       <button 
                        onClick={(e) => handleDeleteProject(e, project.id)}
                        className="p-2 text-gray-300 hover:text-red-500 hover:bg-red-50 rounded-xl transition-all opacity-0 group-hover:opacity-100"
                       >
                         <Trash2 className="w-4 h-4" />
                       </button>
                    </div>
                  </div>
                </motion.div>
              ))
            )}
          </div>
        </div>
      </PageContainer>
    </ProtectedRoute>
  );
}
