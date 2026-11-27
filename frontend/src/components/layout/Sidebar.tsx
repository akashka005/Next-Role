import React from 'react';
import { X } from 'lucide-react';
import { ViewMode } from '../../types/analysis';
import { EtherealLogo, EtherealNavIcon } from '../ui/EtherealIcons';
import { HookSidebar } from './HookSidebar';
import { Watcher } from '../ui/Watcher';

interface SidebarProps {
  currentView: ViewMode;
  onNavigate: (view: ViewMode) => void;
  isOpenMobile: boolean;
  onCloseMobile: () => void;
  hasActiveAnalysis: boolean;
  isDemoMode: boolean;
  onOpenStatusModal: () => void;
}

export function Sidebar({
  currentView,
  onNavigate,
  isOpenMobile,
  onCloseMobile,
  hasActiveAnalysis,
  isDemoMode,
  onOpenStatusModal,
}: SidebarProps) {
  const navItemsList: Array<{
    id: ViewMode;
    label: string;
    iconName: string;
    badge?: string;
  }> = [
    {
      id: 'overview',
      label: 'Overview',
      iconName: 'overview',
    },
    {
      id: 'analyze',
      label: 'Analyze Resume',
      iconName: 'analyze',
    },
    {
      id: 'intelligence',
      label: 'Career Intelligence',
      iconName: 'intelligence',
      badge: hasActiveAnalysis ? 'Active' : undefined,
    },
    {
      id: 'battlecard',
      label: 'Battlecard Studio',
      iconName: 'battlecard',
      badge: hasActiveAnalysis ? 'Ready' : undefined,
    },
    {
      id: 'history',
      label: 'Analysis History',
      iconName: 'history',
    },
  ];

  const handleSelect = (view: ViewMode) => {
    onNavigate(view);
    onCloseMobile();
  };

  const activeIndex = navItemsList.findIndex((item) => item.id === currentView);

  const hookItems = navItemsList.map((item) => ({
    id: item.id,
    label: item.label,
    icon: (
      <EtherealNavIcon
        name={item.iconName}
        isActive={currentView === item.id}
        size={18}
      />
    ),
    badge: item.badge,
    onClick: () => handleSelect(item.id),
  }));

  return (
    <>
      {isOpenMobile && (
        <div
          className="fixed inset-0 bg-[#0B0F17]/80 backdrop-blur-xs z-40 md:hidden"
          onClick={onCloseMobile}
          aria-hidden="true"
        />
      )}
      <aside
        className={`fixed md:sticky top-0 left-0 h-screen w-64 md:w-60 shrink-0 bg-[#101622] border-r border-[#273246] flex flex-col z-50 transition-transform duration-200 ease-in-out ${
          isOpenMobile ? 'translate-x-0' : '-translate-x-full md:translate-x-0'
        }`}
      >
        <div className="h-16 flex items-center justify-between px-5 border-b border-[#273246] shrink-0">
          <div className="flex items-center gap-2.5">
            <EtherealLogo size={32} />
            <div>
              <span className="font-semibold text-base tracking-tight text-[#F1F5F9] flex items-center gap-1.5">
                <span>NextRole</span>
              </span>
              <span className="block text-[10px] font-mono tracking-wider text-[#748197] uppercase">
                Career Intel
              </span>
            </div>
          </div>
          <div className="flex items-center gap-2">
            <button
              onClick={onCloseMobile}
              className="p-1 rounded-md text-[#A1ADBD] hover:text-[#F1F5F9] hover:bg-[#151D2B] md:hidden cursor-pointer"
              aria-label="Close menu"
            >
              <X size={18} />
            </button>
          </div>
        </div>
        <div className="flex-1 overflow-y-auto px-2 py-3 space-y-1">
          <div className="px-3 pb-1 text-[10px] font-mono uppercase tracking-wider text-[#748197]">
            Workspace
          </div>

          <HookSidebar
            items={hookItems}
            value={activeIndex >= 0 ? activeIndex : undefined}
            onChange={(idx) => {
              if (navItemsList[idx]) {
                handleSelect(navItemsList[idx].id);
              }
            }}
            color="#8299FF"
            dashed={true}
          />
        </div>
        <div className="px-4 py-3 border-t border-[#273246] flex flex-col items-center shrink-0">
          <Watcher
            follow={60}
            bounce={30}
            size={76}
            shape="Cube"
            eyes="Slant"
            className="mb-1"
          />
          <div className="text-[10px] font-mono text-[#748197] text-center mt-1">
            Observer Active • <span className="text-[#8299FF]">Poke for insights</span>
          </div>
        </div>
        <div className="p-3 border-t border-[#273246] space-y-1 shrink-0">
          <button
            onClick={() => handleSelect('settings')}
            className={`w-full flex items-center gap-3 px-3 py-2 rounded-lg text-xs font-medium transition-colors cursor-pointer group ${
              currentView === 'settings'
                ? 'bg-[#1B2637] text-[#F1F5F9]'
                : 'text-[#A1ADBD] hover:text-[#F1F5F9] hover:bg-[#151D2B]'
            }`}
          >
            <EtherealNavIcon
              name="settings"
              isActive={currentView === 'settings'}
              size={16}
            />
            <span>Settings</span>
          </button>
        </div>
      </aside>
    </>
  );
}

export default Sidebar;