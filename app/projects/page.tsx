"use client";

import React from "react";
import { PageContainer } from "@/components/layout/PageContainer";
import { Card } from "@/components/ui/Card";
import { Button } from "@/components/ui/Button";
import { 
  Folder, 
  MoreHorizontal, 
  Search, 
  Filter, 
  List as ListIcon,
  Plus,
  Clock,
  Trash2,
  FolderOpen,
  ExternalLink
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

export default function ProjectsPage() {
  const { user } = useAuth();
  const router = useRouter();
  const { resetBuilder } = useBuilderStore();
  const [projects, setProjects] = React.useState<Project[]>([]);
  const [isLoading, setIsLoading] = React.useState(true);
  const [searchQuery, setSearchQuery] = React.useState("");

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

  React.useEffect(() => {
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

  const filteredProjects = projects.filter(p => 
    p.project_name.toLowerCase().includes(searchQuery.toLowerCase())
  );

  return (
    <ProtectedRoute>
      <PageContainer>
        <div className="flex items-center justify-between mb-8">
          <div>
            <h1 className="text-4xl font-black text-brand-nearblack tracking-tighter">Your Designs</h1>
            <p className="text-gray-500 font-medium mt-1">Manage and organize all your design masterpieces.</p>
          </div>
          <div className="flex items-center gap-3">
            <Button 
              onClick={() => {
                resetBuilder();
                router.push("/builder");
              }}
              className="gap-2 px-6 shadow-xl shadow-black/10"
            >
              <Plus className="w-4 h-4" /> Create New
            </Button>
          </div>
        </div>

        <div className="flex items-center gap-4 mb-10">
          <div className="relative flex-1 max-w-md group">
            <Search className="absolute left-4 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-400 group-focus-within:text-brand-nearblack transition-colors" />
            <input
              type="text"
              placeholder="Search by project name..."
              className="w-full pl-11 pr-4 py-3 bg-white/50 backdrop-blur-md border border-black/5 rounded-2xl text-sm font-medium focus:outline-none focus:ring-4 focus:ring-black/5 transition-all"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
            />
          </div>
        </div>

        {isLoading ? (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {[1, 2, 3].map((i) => (
              <div key={i} className="h-64 rounded-[2.5rem] bg-black/[0.02] animate-pulse border border-black/5" />
            ))}
          </div>
        ) : filteredProjects.length === 0 ? (
          <div className="flex flex-col items-center justify-center py-24 text-center">
            <div className="w-20 h-20 rounded-[2rem] bg-black/5 flex items-center justify-center mb-6">
               <FolderOpen className="w-10 h-10 text-gray-300" />
            </div>
            <h3 className="text-2xl font-black text-brand-nearblack tracking-tight">No projects yet</h3>
            <p className="text-gray-400 mt-2 max-w-[300px] font-medium leading-relaxed">
              Start building your first UI masterpiece and it will appear here.
            </p>
            <Button 
              onClick={() => {
                resetBuilder();
                router.push("/builder");
              }}
              className="mt-8 px-8 py-6 rounded-2xl shadow-2xl shadow-black/10 transition-all hover:scale-105 active:scale-95"
            >
              Create Your First Project
            </Button>
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {filteredProjects.map((project, idx) => (
              <motion.div
                key={project.id}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: idx * 0.05 }}
                onClick={() => router.push(`/builder?id=${project.id}`)}
                className="group relative h-[360px] rounded-[2.5rem] border border-black/5 bg-white/40 hover:bg-white backdrop-blur-xl hover:shadow-[0_40px_80px_-20px_rgba(0,0,0,0.1)] transition-all duration-500 cursor-pointer overflow-hidden p-3"
              >
                {/* Thumbnail Area */}
                <div className="h-52 rounded-[2rem] bg-gradient-to-br from-brand-sand/40 to-brand-cream/20 relative overflow-hidden border border-black/5 flex items-center justify-center">
                   <div className="absolute inset-0 design-grid opacity-[0.2]" />
                   
                   {project.preview_image ? (
                     <img 
                      src={project.preview_image} 
                      alt={project.project_name}
                      className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700"
                     />
                   ) : (
                     <div className="p-4 rounded-2xl bg-white/80 backdrop-blur-md shadow-xl translate-y-2 group-hover:translate-y-0 transition-transform duration-500">
                        <Folder className="w-8 h-8 text-brand-nearblack opacity-20" />
                     </div>
                   )}
                   
                   {/* Actions Overlay */}
                   <div className="absolute inset-0 bg-black/10 opacity-0 group-hover:opacity-100 transition-all duration-300 flex items-center justify-center gap-3">
                      <Button size="sm" variant="glass" className="rounded-full shadow-2xl font-bold py-4 px-8 backdrop-blur-md border-white/40">
                        Open Design
                      </Button>
                   </div>
                </div>

                {/* Content */}
                <div className="px-5 py-6">
                  <div className="flex items-center justify-between mb-2">
                    <h3 className="font-black text-brand-nearblack text-xl tracking-tighter truncate pr-4">{project.project_name}</h3>
                    <div className="flex items-center gap-1">
                      <button 
                        onClick={(e) => {
                          e.stopPropagation();
                        }}
                        className="p-2 hover:bg-black/5 rounded-full transition-colors opacity-0 group-hover:opacity-100"
                      >
                        <ExternalLink className="w-4 h-4 text-gray-400" />
                      </button>
                    </div>
                  </div>
                  <div className="flex items-center justify-between">
                    <div className="flex items-center gap-2 text-[10px] font-bold text-gray-400 uppercase tracking-[2px]">
                      <Clock className="w-3.5 h-3.5" />
                      <span>{new Date(project.updated_at).toLocaleDateString()}</span>
                    </div>
                    
                    <button 
                      onClick={(e) => handleDeleteProject(e, project.id)}
                      className="p-2 text-gray-300 hover:text-red-500 hover:bg-red-50 rounded-[1.2rem] transition-all opacity-0 group-hover:opacity-100"
                    >
                      <Trash2 className="w-4 h-4" />
                    </button>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        )}
      </PageContainer>
    </ProtectedRoute>
  );
}
