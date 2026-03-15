"use client";

/* eslint-disable @typescript-eslint/no-explicit-any */
import React from 'react';
import { useSortable } from '@dnd-kit/sortable';
import { CSS } from '@dnd-kit/utilities';
import { BuilderComponent, useBuilderStore } from '@/store/useBuilderStore';
import { Button } from '@/components/ui/Button';
import { Input } from '@/components/ui/Input';
import { Card } from '@/components/ui/Card';
import { Trash2, GripVertical } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';

interface CanvasComponentProps {
  component: BuilderComponent;
}

const ComponentPreview = ({ component }: { component: BuilderComponent }) => {
  const { type, props } = component;

  switch (type) {
    case 'Button':
      return <Button variant={props.variant}>{props.text}</Button>;
    case 'Input':
      return <Input label={props.label} placeholder={props.placeholder} disabled />;
    case 'Card':
      return (
        <Card className="w-full" glass={true}>
          <h3 className="text-lg font-black tracking-tight">{props.title}</h3>
          <p className="text-sm text-gray-500 mt-2 font-medium">{props.description}</p>
        </Card>
      );
    case 'Navbar':
      return (
        <nav className="flex items-center justify-between p-6 bg-white border border-black/5 w-full rounded-[2rem] shadow-sm">
          <div className="font-black text-xl tracking-tighter">{props.title}</div>
          <div className="flex gap-8">
            {props.links?.map((link: string, i: number) => (
              <span key={i} className="text-xs font-black uppercase tracking-widest text-gray-400 hover:text-black transition-colors cursor-pointer">{link}</span>
            ))}
          </div>
        </nav>
      );
    case 'Hero':
      return (
        <div className="py-24 px-12 text-center bg-white rounded-[3.5rem] w-full border border-black/5 shadow-2xl shadow-black/[0.02] relative overflow-hidden">
          <div className="absolute inset-0 design-grid opacity-[0.1]" />
          <h1 className="text-6xl font-black mb-6 tracking-tighter text-brand-nearblack relative z-10">{props.title}</h1>
          <p className="text-xl text-gray-400 max-w-2xl mx-auto leading-relaxed font-medium relative z-10">{props.subtitle}</p>
        </div>
      );
    case 'Image':
      return (
        <div className="rounded-[3rem] overflow-hidden border border-black/5 w-full shadow-2xl h-[450px]">
          <img 
            src={props.src} 
            alt={props.alt} 
            className="w-full h-full object-cover" 
            crossOrigin="anonymous"
          />
        </div>
      );
    case 'Text':
      return (
        <div className="max-w-2xl mx-auto py-8">
          <p className="text-2xl text-brand-darkgray leading-relaxed text-center font-bold tracking-tight italic opacity-80">
            "{props.content}"
          </p>
        </div>
      );
    case 'Section':
      return (
        <section className={`rounded-[3rem] border-2 border-dashed border-black/5 bg-black/[0.01] ${props.padding} min-h-[200px] w-full flex flex-col items-center justify-center`}>
          <h2 className="text-xs font-black text-gray-300 uppercase tracking-[4px]">{props.title}</h2>
        </section>
      );
    case 'Sidebar':
      return (
        <aside className="w-full rounded-[2.5rem] bg-black/[0.02] border border-black/5 p-8 flex flex-col gap-6">
          <h3 className="text-[10px] font-black text-gray-400 uppercase tracking-[3px]">{props.title}</h3>
          <div className="space-y-4">
            {props.items?.map((item: string, i: number) => (
              <div key={i} className="text-sm font-bold text-gray-500 flex items-center gap-3">
                <div className="w-1.5 h-1.5 rounded-full bg-gray-200" />
                {item}
              </div>
            ))}
          </div>
        </aside>
      );
    case 'Footer':
      return (
        <footer className="w-full py-12 px-8 rounded-[3rem] bg-white border border-black/5 text-center mt-8">
          <p className="text-[10px] font-black text-gray-400 uppercase tracking-[2px]">{props.copyright}</p>
        </footer>
      );
    default:
      return <div className="p-4 border border-red-200 bg-red-50 text-red-500 rounded-xl">Unknown component: {type}</div>;
  }
};

export const CanvasComponent = ({ component }: CanvasComponentProps) => {
  const {
    attributes,
    listeners,
    setNodeRef,
    transform,
    transition,
    isDragging,
  } = useSortable({ id: component.id });

  const { selectComponent, selectedComponentId, removeComponent } = useBuilderStore();
  const isSelected = selectedComponentId === component.id;

  const style = {
    transform: CSS.Transform.toString(transform),
    transition,
  };

  return (
    <motion.div
      ref={setNodeRef}
      style={style}
      layout
      initial={{ opacity: 0, scale: 0.9 }}
      animate={{ opacity: 1, scale: 1 }}
      className={`
        relative group transition-all duration-500
        ${isDragging ? 'opacity-0 z-0' : 'z-10'}
        mb-6
      `}
    >
      <motion.div
        onClick={(e) => {
          e.stopPropagation();
          selectComponent(component.id);
        }}
        whileHover={{ scale: 1.005, y: -2 }}
        whileTap={{ scale: 0.995 }}
        className={`
          relative w-full rounded-[3rem] p-4 transition-all duration-500
          ${isSelected ? 'bg-white shadow-[0_40px_80px_-20px_rgba(0,0,0,0.15)] ring-2 ring-brand-nearblack ring-offset-[12px]' : 'hover:bg-white/40 cursor-pointer'}
        `}
      >
        <AnimatePresence>
          {isSelected && (
            <motion.div 
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: 10 }}
              className="absolute -top-6 left-1/2 -translate-x-1/2 px-4 py-1 bg-brand-nearblack rounded-full text-[9px] font-black text-brand-sand uppercase tracking-[2px] z-50 shadow-xl"
            >
              Active Node
            </motion.div>
          )}
        </AnimatePresence>

        {/* Improved Actions Overlay */}
        <div className="absolute -top-4 right-10 flex items-center gap-2 opacity-0 group-hover:opacity-100 transition-all duration-300 z-50">
          <div 
            {...attributes} 
            {...listeners}
            className="p-3 bg-white shadow-2xl border border-black/5 rounded-2xl cursor-grab active:cursor-grabbing hover:bg-gray-50 transition-colors"
          >
            <GripVertical className="w-4 h-4 text-gray-400" />
          </div>
          <button
            onClick={(e) => {
              e.stopPropagation();
              removeComponent(component.id);
            }}
            className="p-3 bg-white shadow-2xl border border-black/5 text-red-500 rounded-2xl hover:bg-red-50 transition-colors"
          >
            <Trash2 className="w-4 h-4" />
          </button>
        </div>

        <ComponentPreview component={component} />
      </motion.div>
    </motion.div>
  );
};
