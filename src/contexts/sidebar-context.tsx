'use client';
import { useBoolean } from '@/hooks/use-boolean';
import { createContext, ReactNode, useContext } from 'react';

function useSidebar() {
  const isOpen = useBoolean(true);

  return {
    sidebarOpen: isOpen.value,
    toggleSidebar: isOpen.toggle,
  };
}

export const SidebarContext = createContext<ReturnType<typeof useSidebar> | undefined>(undefined);

export function useSidebarContext() {
  const context = useContext(SidebarContext);

  if (context === undefined) {
    throw new Error('useSidebarContext must be used within a SidebarProvider');
  }

  return context;
}

export function SidebarProvider(props: { children: ReactNode }) {
  const value = useSidebar();

  return <SidebarContext.Provider value={value}>{props.children}</SidebarContext.Provider>;
}
