"use client";

import React from 'react';
import { useDraggable } from '@dnd-kit/core';
import { ComponentType } from '@/store/useBuilderStore';
import { 
  Type, 
  Square, 
  MousePointer2, 
  Layout, 
  Image as ImageIcon, 
  Navigation,
  Box,
  Rows
} from 'lucide-react';

interface LibraryItemProps {
  type: ComponentType;
  label: string;
}

const ICON_MAP = {
  'Button': MousePointer2,
  'Input': Type,
  'Card': Box,
  'Navbar': Navigation,
  'Hero': Layout,
  'Image': ImageIcon,
  'Text': Rows,
  'Section': Square,
};

export const LibraryItem = ({ type, label }: LibraryItemProps) => {
  const { attributes, listeners, setNodeRef, isDragging } = useDraggable({
    id: `library-${type}`,
    data: {
      type,
      isLibraryItem: true,
    },
  });

  const Icon = ICON_MAP[type] || Square;

  return (
    <div
      ref={setNodeRef}
      {...listeners}
      {...attributes}
      className={`
        flex items-center gap-4 p-4 rounded-2xl border border-black/5 bg-white/50 
        hover:bg-white hover:border-black/10 hover:shadow-md cursor-grab active:cursor-grabbing
        transition-all group
        ${isDragging ? 'opacity-20 scale-95' : 'opacity-100'}
      `}
    >
      <div className="p-3 rounded-xl bg-black/5 group-hover:bg-brand-sand transition-colors">
        <Icon className="w-5 h-5 text-brand-darkgray" />
      </div>
      <span className="text-sm font-bold text-brand-nearblack">{label}</span>
    </div>
  );
};
