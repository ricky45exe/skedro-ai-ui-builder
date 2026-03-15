"use client";

import React from 'react';
import { useDroppable } from '@dnd-kit/core';
import { SortableContext, verticalListSortingStrategy } from '@dnd-kit/sortable';
import { CanvasComponent } from './CanvasComponent';
import { useBuilderStore } from '@/store/useBuilderStore';
import { Plus } from 'lucide-react';

export const DroppableCanvas = () => {
  const { pages, activePageId } = useBuilderStore();
  const components = pages[activePageId] || [];
  const { setNodeRef, isOver } = useDroppable({
    id: 'canvas-droppable',
  });

  return (
    <div
      ref={setNodeRef}
      className={`
        relative min-h-[calc(100vh-140px)] w-full max-w-4xl mx-auto rounded-3xl transition-all duration-200
        ${isOver ? 'bg-black/5 ring-2 ring-brand-nearblack ring-dashed ring-offset-4' : 'bg-transparent'}
      `}
    >
      <SortableContext 
        items={components.map(c => c.id)} 
        strategy={verticalListSortingStrategy}
      >
        <div 
          id="builder-canvas"
          className={`
          flex flex-col gap-0 p-8 min-h-[600px] transition-all duration-700
          ${components.length > 0 ? 'bg-white shadow-[0_40px_100px_-20px_rgba(0,0,0,0.08)] border border-black/5 rounded-[4rem]' : ''}
          ${isOver ? 'ring-4 ring-brand-nearblack/10 scale-[1.01]' : ''}
        `}>
          {components.map((component) => (
            <CanvasComponent key={component.id} component={component} />
          ))}
        </div>
      </SortableContext>
    </div>
  );
};
