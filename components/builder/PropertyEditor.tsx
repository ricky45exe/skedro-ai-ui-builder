"use client";

/* eslint-disable @typescript-eslint/no-explicit-any */
import React from 'react';
import { useBuilderStore } from '@/store/useBuilderStore';
import { Input } from '@/components/ui/Input';
import { Button } from '@/components/ui/Button';
import { Settings2, Trash2 } from 'lucide-react';

export const PropertyEditor = () => {
  const { pages, activePageId, selectedComponentId, updateComponentProps, removeComponent } = useBuilderStore();
  const components = pages[activePageId] || [];
  const selectedComponent = components.find((c) => c.id === selectedComponentId);

  if (!selectedComponent) {
    return (
      <div className="flex flex-col items-center justify-center h-full text-center p-10">
        <div className="w-20 h-20 rounded-[2rem] bg-black/[0.03] border border-black/5 flex items-center justify-center mb-6 animate-pulse">
          <Settings2 className="w-8 h-8 text-gray-300" />
        </div>
        <h4 className="text-lg font-bold text-brand-nearblack tracking-tight">Select a component</h4>
        <p className="text-sm text-gray-400 mt-2 max-w-[200px] leading-relaxed">
          Click on any element in the canvas to customize its appearance.
        </p>
      </div>
    );
  }

  const handlePropChange = (key: string, value: any) => {
    updateComponentProps(selectedComponent.id, { [key]: value });
  };

  return (
    <div className="p-8 space-y-10">
      <div className="flex items-center justify-between">
        <div>
          <p className="text-[10px] font-bold text-gray-400 uppercase tracking-[3px] mb-1">Editing</p>
          <h3 className="text-2xl font-bold text-brand-nearblack tracking-tighter">{selectedComponent.type}</h3>
        </div>
        <button 
          onClick={() => removeComponent(selectedComponent.id)}
          className="p-2.5 text-red-500 hover:bg-red-50 rounded-xl transition-colors border border-transparent hover:border-red-100"
        >
          <Trash2 className="w-5 h-5" />
        </button>
      </div>

      <div className="space-y-8">
        {selectedComponent.type === 'Button' && (
          <>
            <Input 
              label="Button Text" 
              value={selectedComponent.props.text as string}
              onChange={(e) => handlePropChange('text', e.target.value)}
            />
            <div className="space-y-3">
              <label className="text-xs font-bold text-gray-400 uppercase tracking-widest ml-1">Variant</label>
              <div className="grid grid-cols-2 gap-2">
                {['primary', 'secondary', 'ghost', 'glass'].map((v) => (
                  <button
                    key={v}
                    onClick={() => handlePropChange('variant', v)}
                    className={`
                      px-3 py-2.5 rounded-xl text-xs font-bold capitalize transition-all
                      ${selectedComponent.props.variant === v 
                        ? 'bg-brand-nearblack text-white shadow-lg' 
                        : 'bg-white border border-black/5 text-brand-darkgray hover:bg-black/[0.02]'}
                    `}
                  >
                    {v}
                  </button>
                ))}
              </div>
            </div>
          </>
        )}

        {selectedComponent.type === 'Input' && (
          <>
            <Input 
              label="Field Label" 
              value={selectedComponent.props.label as string}
              onChange={(e) => handlePropChange('label', e.target.value)}
            />
            <Input 
              label="Placeholder" 
              value={selectedComponent.props.placeholder as string}
              onChange={(e) => handlePropChange('placeholder', e.target.value)}
            />
          </>
        )}

        {selectedComponent.type === 'Card' && (
          <>
            <Input 
              label="Header Title" 
              value={selectedComponent.props.title as string}
              onChange={(e) => handlePropChange('title', e.target.value)}
            />
            <Input 
              label="Short Description" 
              value={selectedComponent.props.description as string}
              onChange={(e) => handlePropChange('description', e.target.value)}
            />
          </>
        )}

        {selectedComponent.type === 'Navbar' && (
          <>
            <Input 
              label="Brand Name" 
              value={selectedComponent.props.title as string}
              onChange={(e) => handlePropChange('title', e.target.value)}
            />
          </>
        )}

        {selectedComponent.type === 'Hero' && (
          <>
             <div className="space-y-3">
              <label className="text-xs font-bold text-gray-400 uppercase tracking-widest ml-1">Main Heading</label>
              <textarea
                value={selectedComponent.props.title as string}
                onChange={(e) => handlePropChange('title', e.target.value)}
                className="w-full min-h-[100px] rounded-2xl border border-black/5 bg-white/50 px-4 py-3 text-sm font-medium focus:outline-none focus:ring-2 focus:ring-black/5"
              />
            </div>
            <Input 
              label="Subheading Text" 
              value={selectedComponent.props.subtitle as string}
              onChange={(e) => handlePropChange('subtitle', e.target.value)}
            />
          </>
        )}
        
        {selectedComponent.type === 'Image' && (
          <>
            <Input 
              label="Unsplash or Image URL" 
              value={selectedComponent.props.src as string}
              onChange={(e) => handlePropChange('src', e.target.value)}
            />
            <Input 
              label="Accessibility Label (Alt)" 
              value={selectedComponent.props.alt as string}
              onChange={(e) => handlePropChange('alt', e.target.value)}
            />
          </>
        )}

        {selectedComponent.type === 'Text' && (
          <div className="space-y-3">
            <label className="text-xs font-bold text-gray-400 uppercase tracking-widest ml-1">Content Text</label>
            <textarea
              value={selectedComponent.props.content as string}
              onChange={(e) => handlePropChange('content', e.target.value)}
              className="w-full min-h-[150px] rounded-2xl border border-black/5 bg-white/50 px-4 py-3 text-sm font-medium focus:outline-none focus:ring-2 focus:ring-black/5"
            />
          </div>
        )}

        {selectedComponent.type === 'Section' && (
          <>
            <Input 
              label="Section Label" 
              value={selectedComponent.props.title as string}
              onChange={(e) => handlePropChange('title', e.target.value)}
            />
            <div className="space-y-3">
              <label className="text-xs font-bold text-gray-400 uppercase tracking-widest ml-1">Padding</label>
              <select 
                 value={selectedComponent.props.padding as string}
                 onChange={(e) => handlePropChange('padding', e.target.value)}
                 className="w-full rounded-2xl border border-black/5 bg-white/10 px-4 py-3 text-sm font-bold focus:outline-none ring-1 ring-black/5"
              >
                <option value="p-4">Small</option>
                <option value="p-12">Medium</option>
                <option value="p-24">Large</option>
              </select>
            </div>
          </>
        )}

        {selectedComponent.type === 'Sidebar' && (
          <>
            <Input 
              label="App Workspace Name" 
              value={selectedComponent.props.title as string}
              onChange={(e) => handlePropChange('title', e.target.value)}
            />
          </>
        )}

        {selectedComponent.type === 'Footer' && (
          <>
            <Input 
              label="Copyright Text" 
              value={selectedComponent.props.copyright as string}
              onChange={(e) => handlePropChange('copyright', e.target.value)}
            />
          </>
        )}
      </div>

      <div className="pt-10 border-t border-black/5 mt-auto">
        <Button 
          variant="secondary" 
          className="w-full bg-red-50 text-red-500 hover:bg-red-100 hover:text-red-600 border-none rounded-2xl py-6 font-bold"
          onClick={() => removeComponent(selectedComponent.id)}
        >
          Destroy Component
        </Button>
      </div>
    </div>
  );
};
