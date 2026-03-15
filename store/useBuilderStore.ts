/* eslint-disable @typescript-eslint/no-explicit-any */
import { create } from 'zustand';
import { persist } from 'zustand/middleware';
import { v4 as uuidv4 } from 'uuid';

export type ComponentType = 
  | 'Button' 
  | 'Input' 
  | 'Card' 
  | 'Navbar' 
  | 'Hero' 
  | 'Image' 
  | 'Text' 
  | 'Section'
  | 'Sidebar'
  | 'Footer';

export interface BuilderComponent {
  id: string;
  type: ComponentType;
  props: Record<string, any>;
}

export type PageId = 'landing' | 'login' | 'dashboard';

interface BuilderState {
  pages: Record<PageId, BuilderComponent[]>;
  activePageId: PageId;
  selectedComponentId: string | null;
  projectId: string | null;
  projectName: string | null;
  
  addComponent: (type: ComponentType, index?: number) => string;
  removeComponent: (id: string) => void;
  moveComponent: (activeId: string, overId: string) => void;
  updateComponentProps: (id: string, props: Record<string, any>) => void;
  selectComponent: (id: string | null) => void;
  setActivePage: (pageId: PageId) => void;
  setPages: (pages: Record<PageId, BuilderComponent[]>) => void;
  setProjectInfo: (id: string | null, name: string | null) => void;
  resetBuilder: () => void;
}

const getDefaultProps = (type: ComponentType): Record<string, any> => {
  switch (type) {
    case 'Button': return { text: 'Click Me', variant: 'primary' };
    case 'Input': return { label: 'Input Label', placeholder: 'Enter text...' };
    case 'Card': return { title: 'Card Title', description: 'This is a description.' };
    case 'Navbar': return { title: 'Skedro App', links: ['Dashboard', 'Projects'] };
    case 'Hero': return { title: 'Design Your Future', subtitle: 'The ultimate canvas for SaaS builders.' };
    case 'Image': return { src: 'https://images.unsplash.com/photo-1618005182384-a83a8bd57fbe?q=80&w=2564&auto=format&fit=crop', alt: 'Design Graphics' };
    case 'Text': return { content: 'Start typing your amazing content here...' };
    case 'Section': return { padding: 'p-12', background: 'bg-white', title: 'New Section' };
    case 'Sidebar': return { title: 'Workspace', items: ['Overview', 'Analytics', 'Settings'] };
    case 'Footer': return { copyright: '© 2026 Skedro Technologies. All rights reserved.' };
    default: return {};
  }
};

const INITIAL_PAGES: Record<PageId, BuilderComponent[]> = {
  landing: [],
  login: [],
  dashboard: [],
};

export const useBuilderStore = create<BuilderState>()(
  persist(
    (set) => ({
      pages: INITIAL_PAGES,
      activePageId: 'landing',
      selectedComponentId: null,
      projectId: null,
      projectName: null,

      addComponent: (type, index) => {
        const id = uuidv4();
        set((state) => {
          const newComponent: BuilderComponent = {
            id,
            type,
            props: getDefaultProps(type),
          };
          const currentComponents = [...state.pages[state.activePageId]];
          if (typeof index === 'number') {
            currentComponents.splice(index, 0, newComponent);
          } else {
            currentComponents.push(newComponent);
          }
          return { 
            pages: { ...state.pages, [state.activePageId]: currentComponents },
            selectedComponentId: id 
          };
        });
        return id;
      },

      removeComponent: (id) => set((state) => ({
        pages: {
          ...state.pages,
          [state.activePageId]: state.pages[state.activePageId].filter((c) => c.id !== id)
        },
        selectedComponentId: state.selectedComponentId === id ? null : state.selectedComponentId,
      })),

      moveComponent: (activeId, overId) => set((state) => {
        const components = [...state.pages[state.activePageId]];
        const oldIndex = components.findIndex((c) => c.id === activeId);
        const newIndex = components.findIndex((c) => c.id === overId);
        
        const [movedItem] = components.splice(oldIndex, 1);
        components.splice(newIndex, 0, movedItem);
        
        return { 
          pages: { ...state.pages, [state.activePageId]: components }
        };
      }),

      updateComponentProps: (id, props) => set((state) => ({
        pages: {
          ...state.pages,
          [state.activePageId]: state.pages[state.activePageId].map((c) => 
            c.id === id ? { ...c, props: { ...c.props, ...props } } : c
          )
        }
      })),

      selectComponent: (id) => set({ selectedComponentId: id }),
      
      setActivePage: (pageId) => set({ activePageId: pageId, selectedComponentId: null }),

      setPages: (pages) => set({ pages }),

      setProjectInfo: (id, name) => set({ projectId: id, projectName: name }),

      resetBuilder: () => set({ 
        pages: INITIAL_PAGES, 
        activePageId: 'landing',
        selectedComponentId: null, 
        projectId: null, 
        projectName: null 
      }),
    }),
    {
      name: 'skedro-builder-v3', // Incremented version
    }
  )
);
