'use client';

import { ChevronRight, type LucideIcon } from 'lucide-react';

import { Collapsible, CollapsibleContent, CollapsibleTrigger } from '@/components/ui/collapsible';
import {
  SidebarGroup,
  SidebarMenu,
  SidebarMenuButton,
  SidebarMenuItem,
  SidebarMenuSub,
  SidebarMenuSubButton,
  SidebarMenuSubItem
} from '@/components/ui/sidebar';
import { ProductLaunchStages } from '@/types';
import clsx from 'clsx';
import { useState } from 'react';

export type NavMainItem = {
  title: string;
  url?: string;
  icon?: LucideIcon;
  isActive?: boolean;
  releaseChannel?: ProductLaunchStages;
  items?: Array<NavMainItem>;
};

function NavMenuSubItem({ item, depth = 1 }: { item: NavMainItem; depth?: number }) {
  const [isOpen, setIsOpen] = useState(item.isActive ?? false);
  const hasChildren = item.items && item.items.length > 0;

  if (hasChildren) {
    // Item with children - make the whole button clickable to toggle
    return (
      <SidebarMenuSubItem>
        <SidebarMenuSubButton
          onClick={(e) => {
            e.preventDefault();
            setIsOpen(!isOpen);
          }}
          className={clsx(
            'cursor-pointer w-full group/submenu',
            'hover:bg-sidebar-accent/50 transition-all duration-200',
            isOpen && 'bg-sidebar-accent/30'
          )}
          isActive={item.isActive}
        >
          <span className="flex-1 font-medium">{item.title}</span>
          <ChevronRight
            className={clsx(
              'h-3.5 w-3.5 transition-all duration-200 ml-auto',
              'text-sidebar-foreground/60 group-hover/submenu:text-sidebar-foreground',
              {
                'rotate-90 text-primary': isOpen,
              }
            )}
          />
        </SidebarMenuSubButton>
        {isOpen && (
          <SidebarMenuSub className={clsx('ml-3 mt-1 space-y-0.5', depth > 1 && 'ml-4')}>
            {item.items?.map((subItem, index) => (
              <NavMenuSubItem key={index} item={subItem} depth={depth + 1} />
            ))}
          </SidebarMenuSub>
        )}
      </SidebarMenuSubItem>
    );
  }

  // Item without children - regular link
  return (
    <SidebarMenuSubItem>
      <SidebarMenuSubButton 
        asChild 
        isActive={item.isActive}
        className={clsx(
          'transition-all duration-200',
          'hover:bg-sidebar-accent hover:text-sidebar-accent-foreground',
          item.isActive && 'bg-primary/10 text-primary font-medium border-l-2 border-primary'
        )}
      >
        <a href={item.url}>
          <span>{item.title}</span>
        </a>
      </SidebarMenuSubButton>
    </SidebarMenuSubItem>
  );
}

export function NavMain(props: { items: NavMainItem[] }) {
  return (
    <SidebarGroup className="space-y-1">
      <SidebarMenu className="space-y-1">
        {props.items.map((item, index) => {
          const hasChildren = item.items && item.items.length > 0;

          return (
            <Collapsible key={index} asChild defaultOpen={item.isActive}>
              <SidebarMenuItem>
                {hasChildren ? (
                  <>
                    <CollapsibleTrigger asChild>
                      <SidebarMenuButton 
                        tooltip={item.title} 
                        className={clsx(
                          'w-full group/nav transition-all duration-200',
                          'hover:bg-sidebar-accent hover:text-sidebar-accent-foreground',
                          'data-[state=open]:bg-sidebar-accent/50',
                          item.isActive && 'bg-primary/10 text-primary font-semibold'
                        )}
                      >
                        {item.icon && (
                          <div className={clsx(
                            'p-1.5 rounded-md transition-all duration-200',
                            'bg-sidebar-accent/50 group-hover/nav:bg-primary/20',
                            item.isActive && 'bg-primary/20 text-primary'
                          )}>
                            <item.icon className="h-4 w-4" />
                          </div>
                        )}
                        <span className="flex-1 font-medium">{item.title}</span>
                        <ChevronRight className={clsx(
                          'ml-auto h-4 w-4 transition-all duration-200',
                          'text-sidebar-foreground/60 group-hover/nav:text-sidebar-foreground',
                          'group-data-[state=open]/collapsible:rotate-90 group-data-[state=open]/collapsible:text-primary'
                        )} />
                        {item.releaseChannel && ['PREVIEW', 'DEPRECATED'].includes(item.releaseChannel) && (
                          <span
                            className={clsx(
                              'text-xs px-2 py-0.5 rounded-full font-semibold',
                              {
                                'bg-gradient-to-r from-purple-500 to-purple-600 text-white shadow-sm': item.releaseChannel === 'PREVIEW',
                                'bg-muted text-muted-foreground': item.releaseChannel === 'DEPRECATED',
                              }
                            )}
                          >
                            {item.releaseChannel}
                          </span>
                        )}
                      </SidebarMenuButton>
                    </CollapsibleTrigger>
                    <CollapsibleContent className="data-[state=open]:animate-collapsible-down data-[state=closed]:animate-collapsible-up">
                      <SidebarMenuSub className="mt-1 space-y-0.5 border-l-2 border-sidebar-border ml-3 pl-3">
                        {item.items?.map((subItem, subIndex) => (
                          <NavMenuSubItem key={subIndex} item={subItem} depth={1} />
                        ))}
                      </SidebarMenuSub>
                    </CollapsibleContent>
                  </>
                ) : (
                  <SidebarMenuButton 
                    asChild 
                    tooltip={item.title}
                    className={clsx(
                      'transition-all duration-200 group/nav',
                      'hover:bg-sidebar-accent hover:text-sidebar-accent-foreground',
                      item.isActive && 'bg-primary/10 text-primary font-semibold'
                    )}
                  >
                    <a href={item.url || '#'}>
                      {item.icon && (
                        <div className={clsx(
                          'p-1.5 rounded-md transition-all duration-200',
                          'bg-sidebar-accent/50 group-hover/nav:bg-primary/20',
                          item.isActive && 'bg-primary/20 text-primary'
                        )}>
                          <item.icon className="h-4 w-4" />
                        </div>
                      )}
                      <span className="font-medium">{item.title}</span>
                      {item.releaseChannel && ['PREVIEW', 'DEPRECATED'].includes(item.releaseChannel) && (
                        <span
                          className={clsx(
                            'text-xs px-2 py-0.5 rounded-full font-semibold ml-auto',
                            {
                              'bg-gradient-to-r from-purple-500 to-purple-600 text-white shadow-sm': item.releaseChannel === 'PREVIEW',
                              'bg-muted text-muted-foreground': item.releaseChannel === 'DEPRECATED',
                            }
                          )}
                        >
                          {item.releaseChannel}
                        </span>
                      )}
                    </a>
                  </SidebarMenuButton>
                )}
              </SidebarMenuItem>
            </Collapsible>
          );
        })}
      </SidebarMenu>
    </SidebarGroup>
  );
}