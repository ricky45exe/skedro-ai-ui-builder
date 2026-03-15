"use client";

import React, { useState, useRef, useEffect } from "react";
import { 
  DndContext, 
  closestCenter,
  KeyboardSensor,
  PointerSensor,
  useSensor,
  useSensors,
  DragEndEvent,
  DragStartEvent,
  DragOverlay
} from "@dnd-kit/core";
import {
  sortableKeyboardCoordinates,
} from "@dnd-kit/sortable";
import { PageContainer } from "@/components/layout/PageContainer";
import { Button } from "@/components/ui/Button";
import { 
  Play, 
  Save,
  Layers,
  ChevronLeft,
  Plus,
  Loader2,
  Sparkles,
  Zap,
  Settings,
  Code,
  Layout,
  LayoutTemplate
} from "lucide-react";

import { ProtectedRoute } from "@/components/ProtectedRoute";
import { useBuilderStore, ComponentType, PageId } from "@/store/useBuilderStore";
import { LibraryItem } from "@/components/builder/LibraryItem";
import { DroppableCanvas } from "@/components/builder/DroppableCanvas";
import { PropertyEditor } from "@/components/builder/PropertyEditor";
import { useAuth } from "@/components/AuthProvider";
import { useSearchParams, useRouter } from "next/navigation";
import { generateCode } from "@/lib/code-generator";
import { ExportModal } from "@/components/builder/ExportModal";
import { motion, AnimatePresence } from "framer-motion";
import html2canvas from "html2canvas";

const libraryItems: { type: ComponentType; label: string }[] = [
  { type: 'Navbar', label: 'Navbar' },
  { type: 'Section', label: 'Section' },
  { type: 'Hero', label: 'Hero Section' },
  { type: 'Card', label: 'Card' },
  { type: 'Button', label: 'Button' },
  { type: 'Input', label: 'Input' },
  { type: 'Image', label: 'Image Block' },
  { type: 'Text', label: 'Text Block' },
  { type: 'Sidebar', label: 'Sidebar' },
  { type: 'Footer', label: 'Footer' },
];

export default function BuilderPage() {
  const { 
    pages,
    activePageId,
    setActivePage,
    addComponent, 
    moveComponent, 
    selectComponent, 
    selectedComponentId, 
    setPages,
    projectId,
    projectName,
    setProjectInfo,
    resetBuilder
  } = useBuilderStore();
  
  const components = pages[activePageId] || [];
  
  const { user } = useAuth();
  const searchParams = useSearchParams();
  const router = useRouter();
  
  const [activeId, setActiveId] = useState<string | null>(null);
  const [isSaving, setIsSaving] = useState(false);
  const [aiPrompt, setAiPrompt] = useState("");
  const [isGenerating, setIsGenerating] = useState(false);
  const [isExportModalOpen, setIsExportModalOpen] = useState(false);
  const [generatedCode, setGeneratedCode] = useState("");

  // Load project if ID is in URL
  useEffect(() => {
    const id = searchParams.get('id');
    if (id && user && id !== projectId) {
      loadProject(id);
    }
  }, [searchParams, user]);

  // Auto-save logic
  useEffect(() => {
    const hasContent = Object.values(pages).some(p => p.length > 0);
    if (hasContent && user) {
      const timer = setTimeout(() => {
        handleSaveProject(projectId ? undefined : "Untitled Website");
      }, 2000);
      return () => clearTimeout(timer);
    }
  }, [pages, user, projectId]);

  const loadProject = async (id: string) => {
    if (!user) return;
    try {
      const response = await fetch(`/api/projects/load?projectId=${id}&userId=${user.uid}`);
      if (!response.ok) throw new Error("Failed to load project");
      const data = await response.json();
      setPages(data.layout_json);
      setProjectInfo(data.id, data.project_name);
    } catch (error) {
      console.error("Load error:", error);
    }
  };

  const generateThumbnail = async () => {
    const canvas = document.getElementById('builder-canvas');
    if (!canvas) return null;
    try {
      const screenshot = await html2canvas(canvas, {
        scale: 0.5,
        backgroundColor: '#ffffff',
        logging: false,
        useCORS: true,
        allowTaint: true,
      });
      return screenshot.toDataURL('image/jpeg', 0.5);
    } catch (err) {
      console.error("Thumbnail error:", err);
      return null;
    }
  };

  const sensors = useSensors(
    useSensor(PointerSensor, {
      activationConstraint: {
        distance: 8,
      },
    }),
    useSensor(KeyboardSensor, {
      coordinateGetter: sortableKeyboardCoordinates,
    })
  );

  const handleDragStart = (event: DragStartEvent) => {
    setActiveId(event.active.id as string);
  };

  const handleDragEnd = (event: DragEndEvent) => {
    const { active, over } = event;
    setActiveId(null);

    if (!over) return;

    if (active.data.current?.isLibraryItem) {
      if (over.id === 'canvas-droppable' || components.some(c => c.id === over.id)) {
        const type = active.data.current.type as ComponentType;
        let dropIndex = components.length;
        const overId = over.id as string;
        const overIndex = components.findIndex(c => c.id === overId);
        if (overIndex !== -1) {
            dropIndex = overIndex;
        }
        addComponent(type, dropIndex);
      }
      return;
    }

    if (active.id !== over.id) {
      moveComponent(active.id as string, over.id as string);
    }
  };

  const handleGenerateFromPrompt = async () => {
    if (!aiPrompt.trim()) return;

    setIsGenerating(true);
    try {
      const response = await fetch("/api/generate-layout", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ prompt: aiPrompt }),
      });

      if (!response.ok) throw new Error("Failed to generate layout");

      const data = await response.json();
      
      if (data.pages) {
        setPages(data.pages);
        setAiPrompt("");
      }
    } catch (error) {
      console.error("AI Generation error:", error);
    } finally {
      setIsGenerating(false);
    }
  };

  const handleSaveProject = async (manualName?: string) => {
    if (!user) return;
    
    setIsSaving(true);
    try {
      let currentProjectId = projectId;
      let currentProjectName = projectName;

      if (!currentProjectId) {
        const name = manualName || prompt("Enter project name:", "My New Website") || "Untitled Website";
        const createRes = await fetch("/api/projects/create", {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({ userId: user.uid, projectName: name })
        });
        const newProject = await createRes.json();
        currentProjectId = newProject.id;
        currentProjectName = newProject.project_name;
        setProjectInfo(currentProjectId, currentProjectName);
        window.history.pushState({}, '', `/builder?id=${currentProjectId}`);
      }

      const previewImage = await generateThumbnail();

      await fetch("/api/projects/save", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          projectId: currentProjectId,
          userId: user.uid,
          layoutJson: pages,
          previewImage: previewImage
        })
      });
    } catch (error) {
      console.error("Save error:", error);
    } finally {
      setTimeout(() => setIsSaving(false), 800);
    }
  };

  const handleExportCode = () => {
    const code = generateCode(pages);
    setGeneratedCode(code);
    setIsExportModalOpen(true);
  };

  return (
    <ProtectedRoute>
      <PageContainer showNavbar={false} showSidebar={false}>
        <DndContext 
          sensors={sensors}
          collisionDetection={closestCenter}
          onDragStart={handleDragStart}
          onDragEnd={handleDragEnd}
        >
          <div className="flex flex-col h-screen overflow-hidden bg-[#F9FAFB]">
            {/* Professional Toolbar */}
            <header className="h-14 border-b border-black/5 bg-white flex items-center justify-between px-6 z-50 shadow-sm shadow-black/[0.02]">
              <div className="flex items-center gap-6">
                <button 
                  onClick={() => {
                    resetBuilder();
                    router.push("/dashboard");
                  }}
                  className="p-2 hover:bg-black/5 rounded-xl transition-all"
                >
                  <ChevronLeft className="w-5 h-5 text-gray-400" />
                </button>
                <div className="h-4 w-px bg-black/5" />
                <div className="flex flex-col">
                  <h2 className="font-extrabold text-brand-nearblack text-sm tracking-tight leading-none mb-1">
                    {projectName || "New Masterpiece"}
                  </h2>
                  <div className="flex items-center gap-2">
                    <span className="w-1.5 h-1.5 rounded-full bg-green-500 animate-pulse" />
                    <span className="text-[9px] text-gray-400 font-black uppercase tracking-widest leading-none">
                      {projectId ? "Cloud Synced" : "Draft"}
                    </span>
                  </div>
                </div>
              </div>

              {/* Page Tabs */}
              <div className="flex items-center bg-black/5 p-1 rounded-2xl gap-1">
                 {(['landing', 'login', 'dashboard'] as PageId[]).map((tab) => (
                   <button
                    key={tab}
                    onClick={() => setActivePage(tab)}
                    className={`
                      px-5 py-2 rounded-xl text-[10px] font-black uppercase tracking-widest transition-all
                      ${activePageId === tab ? 'bg-white text-brand-nearblack shadow-sm' : 'text-gray-400 hover:text-gray-600'}
                    `}
                   >
                     {tab}
                   </button>
                 ))}
              </div>

              <div className="flex items-center gap-3">
                <Button 
                  variant="ghost" 
                  size="sm" 
                  className="gap-2 font-black text-[11px] px-4"
                >
                  <Play className="w-3.5 h-3.5 fill-current" /> Preview
                </Button>
                <div className="h-4 w-px bg-black/5 mx-1" />
                <Button 
                  size="sm" 
                  variant="outline"
                  onClick={handleExportCode}
                  className="gap-2 font-black text-[11px] px-4 border-black/5"
                >
                  <Code className="w-3.5 h-3.5" /> Export
                </Button>
                <Button 
                  size="sm" 
                  onClick={() => handleSaveProject()}
                  disabled={isSaving}
                  className="gap-2 font-black text-[11px] px-6 h-9 rounded-xl shadow-xl shadow-black/5 transition-all"
                >
                  {isSaving ? <Loader2 className="w-3.5 h-3.5 animate-spin" /> : <Save className="w-3.5 h-3.5" />}
                  {isSaving ? "Syncing..." : "Save Project"}
                </Button>
                <div className="h-4 w-px bg-black/5 mx-1" />
                <button className="p-2 hover:bg-black/5 rounded-xl transition-all">
                   <Settings className="w-4 h-4 text-gray-400" />
                </button>
              </div>
            </header>

            <div className="flex-1 flex overflow-hidden">
              {/* Left Workspace: Components */}
              <aside className="w-72 border-r border-black/5 bg-white flex flex-col z-40">
                <div className="p-6 flex-1 overflow-y-auto custom-scrollbar">
                  <div className="flex items-center justify-between mb-8 px-1">
                    <h3 className="text-[10px] font-black text-gray-400 uppercase tracking-[3px]">Stock Area</h3>
                    <Layers className="w-3 h-3 text-gray-300" />
                  </div>
                  
                  <div className="grid grid-cols-1 gap-2.5 mb-10">
                    {libraryItems.map((item) => (
                      <LibraryItem key={item.type} {...item} />
                    ))}
                  </div>

                  <div className="pt-8 border-t border-black/5">
                    <div className="flex items-center justify-between mb-6 px-1">
                      <h3 className="text-[10px] font-black text-gray-400 uppercase tracking-[3px]">{activePageId} Structure</h3>
                      <LayoutTemplate className="w-3 h-3 text-gray-300" />
                    </div>
                    <div className="space-y-1.5">
                       {components.map((comp) => (
                        <div 
                          key={comp.id} 
                          onClick={() => selectComponent(comp.id)}
                          className={`
                            px-4 py-3 rounded-xl text-[12px] font-bold cursor-pointer transition-all flex items-center gap-3
                            ${selectedComponentId === comp.id ? 'bg-brand-nearblack text-white shadow-lg' : 'hover:bg-black/[0.03] text-gray-500 bg-white border border-black/5'}
                          `}
                        >
                          <div className={`w-1.5 h-1.5 rounded-full ${selectedComponentId === comp.id ? 'bg-brand-sand' : 'bg-gray-200'}`} />
                          {comp.type}
                        </div>
                      ))}
                      {components.length === 0 && (
                        <div className="px-4 py-8 rounded-2xl border border-dashed border-black/5 text-center">
                          <p className="text-[10px] text-gray-300 font-bold uppercase tracking-widest leading-relaxed">Canvas is blank</p>
                        </div>
                      )}
                    </div>
                  </div>
                </div>
              </aside>

              {/* Central Canvas Workspace */}
              <main 
                className="flex-1 overflow-y-auto px-20 py-16 design-grid-dot bg-[#F9FAFB] relative transition-all duration-700"
                onClick={() => selectComponent(null)}
              >
                <div className="max-w-4xl mx-auto flex flex-col items-center">
                   {/* AI Generation Bar */}
                   <motion.div 
                     initial={{ opacity: 0, y: -20 }}
                     animate={{ opacity: 1, y: 0 }}
                     className="w-full mb-12 p-1.5 rounded-2xl bg-white shadow-2xl shadow-black/[0.03] border border-black/5 flex items-center gap-2"
                   >
                      <div className="w-10 h-10 rounded-xl bg-brand-sand/30 flex items-center justify-center shrink-0">
                        <Sparkles className="w-4 h-4 text-brand-nearblack" />
                      </div>
                      <input 
                        type="text"
                        className="flex-1 bg-transparent border-none focus:outline-none px-4 font-bold text-xs text-brand-nearblack placeholder:text-gray-300 uppercase tracking-tight"
                        placeholder="Type to prompt Gemini (e.g. 'Complete SaaS website with dark mode')"
                        value={aiPrompt}
                        onChange={(e) => setAiPrompt(e.target.value)}
                        onKeyDown={(e) => e.key === 'Enter' && handleGenerateFromPrompt()}
                      />
                      <Button 
                        size="sm"
                        className="rounded-xl h-10 px-6 font-black text-[10px] uppercase tracking-widest gap-2 bg-brand-nearblack"
                        onClick={handleGenerateFromPrompt}
                        disabled={isGenerating || !aiPrompt.trim()}
                      >
                        {isGenerating ? <Loader2 className="w-3 h-3 animate-spin" /> : <Zap className="w-3 h-3 fill-brand-sand" />}
                        Generate Web
                      </Button>
                   </motion.div>

                   {/* Canvas Area */}
                   <DroppableCanvas />
                   
                   {/* Drop Zone Placeholder when empty */}
                   {components.length === 0 && (
                     <div className="w-full h-96 rounded-[3rem] border-2 border-dashed border-black/5 flex flex-col items-center justify-center text-center opacity-40 group">
                        <div className="p-8 bg-white rounded-[2.5rem] shadow-xl border border-black/5 mb-6">
                           <Layout className="w-12 h-12 text-gray-300" />
                        </div>
                        <h3 className="text-xl font-black text-brand-nearblack tracking-tighter">Start your masterpiece</h3>
                        <p className="text-xs text-gray-400 font-bold uppercase tracking-widest mt-2">Drag components from stock or use AI</p>
                     </div>
                   )}
                </div>
              </main>

              {/* Right Workspace: Properties */}
              <aside className="w-80 border-l border-black/5 bg-white z-40">
                <div className="h-full overflow-y-auto custom-scrollbar">
                  <div className="p-6 border-b border-black/5 flex items-center justify-between">
                     <h3 className="text-[10px] font-black text-gray-400 uppercase tracking-[3px]">Inspector</h3>
                     <Settings className="w-3 h-3 text-gray-300" />
                  </div>
                  <PropertyEditor />
                </div>
              </aside>
            </div>
          </div>

          <DragOverlay dropAnimation={null}>
            {activeId ? (
              <div className="bg-white border-2 border-brand-nearblack px-6 py-4 rounded-3xl shadow-[0_32px_64px_-12px_rgba(0,0,0,0.15)] flex items-center gap-4 scale-105 cursor-grabbing">
                 <div className="w-10 h-10 rounded-2xl bg-brand-sand flex items-center justify-center">
                   <Plus className="w-5 h-5 text-brand-nearblack" />
                 </div>
                 <div className="flex flex-col">
                   <span className="text-[10px] font-black text-brand-nearblack uppercase tracking-widest">Placing Node</span>
                   <span className="text-[8px] text-gray-400 font-black uppercase tracking-widest">Release on Canvas</span>
                 </div>
              </div>
            ) : null}
          </DragOverlay>
          
          <ExportModal 
            isOpen={isExportModalOpen} 
            onClose={() => setIsExportModalOpen(false)} 
            code={generatedCode} 
          />
        </DndContext>
      </PageContainer>
    </ProtectedRoute>
  );
}
