import React from 'react';
import { Menu, Radio, Sun, Moon, Palette } from 'lucide-react';
import { ViewMode } from '../../types/analysis';

interface HeaderProps {
  currentView: ViewMode;
  onOpenMobileMenu: () => void;
  isDemoMode: boolean;
  onToggleDemoMode: () => void;
  backendHealth: {
    connected: boolean;
    checking: boolean;
    statusText: string;
  };
  currentTheme?: string;
  onToggleTheme?: () => void;
}

export function Header({
  currentView,
  onOpenMobileMenu,
  isDemoMode,
  onToggleDemoMode,
  backendHealth,
  currentTheme = 'dark',
  onToggleTheme,
}: HeaderProps) {
  const pageTitles: Record<ViewMode, { title: string; category: string }> = {
    overview: { title: 'Executive Overview', category: 'Intelligence Hub' },
    analyze: { title: 'Analyze Resume', category: 'Intake Pipeline' },
    orchestration: { title: 'Career Intelligence Pipeline', category: 'Multi-Agent Processing' },
    intelligence: { title: 'Career Intelligence Dossier', category: 'Analysis & Strategy' },
    battlecard: { title: 'Interview Day Battlecard Studio', category: 'Execution Workspace' },
    history: { title: 'Analysis History', category: 'Archive & Auditing' },
    metrics: { title: 'System Observability & Metrics', category: 'Infrastructure Health' },
    settings: { title: 'Settings & Integrations', category: 'System Configuration' },
    'api-docs': { title: 'FastAPI Specification', category: 'Developer Documentation' },
  };

  const { title, category } = pageTitles[currentView] || {
    title: 'Workspace',
    category: 'NextRole',
  };

  return (
    <header className="h-16 shrink-0 bg-[#0B0F17]/90 backdrop-blur-md border-b border-[#273246] px-4 md:px-6 flex items-center justify-between sticky top-0 z-30">
      <div className="flex items-center gap-3">
        <button
          onClick={onOpenMobileMenu}
          className="md:hidden p-2 text-[#A1ADBD] hover:text-[#F1F5F9] hover:bg-[#151D2B] rounded-lg transition-colors cursor-pointer"
          aria-label="Open navigation menu"
        >
          <Menu size={20} />
        </button>

        <div className="flex items-center gap-2">
          <span className="text-xs font-mono text-[#748197] hidden sm:inline">
            {category}
          </span>
          <span className="text-xs text-[#748197] hidden sm:inline">/</span>
          <h1 className="text-sm md:text-base font-semibold text-[#F1F5F9] tracking-tight">
            {title}
          </h1>
        </div>
      </div>
      <div className="flex items-center gap-2.5">
        <div
          className={`hidden lg:flex items-center gap-1.5 px-2.5 py-1 rounded-md text-xs font-mono border ${
            backendHealth.connected
              ? 'bg-[#45B889]/10 text-[#45B889] border-[#45B889]/25'
              : isDemoMode
              ? 'bg-[#8299FF]/10 text-[#8299FF] border-[#8299FF]/25'
              : 'bg-[#E77983]/10 text-[#E77983] border-[#E77983]/25'
          }`}
          title={isDemoMode ? 'Demo Engine Active' : backendHealth.statusText}
        >
          <span
            className={`w-1.5 h-1.5 rounded-full ${
              backendHealth.connected
                ? 'bg-[#45B889]'
                : isDemoMode
                ? 'bg-[#8299FF]'
                : 'bg-[#E77983]'
            }`}
          />
          <span>{isDemoMode ? 'Demo Engine Active' : backendHealth.statusText}</span>
        </div>
        <button
          onClick={onToggleDemoMode}
          className={`flex items-center gap-1.5 px-2.5 py-1 rounded-md text-xs font-mono border transition-all cursor-pointer ${
            isDemoMode
              ? 'bg-[#8299FF]/15 text-[#8299FF] border-[#8299FF]/30 hover:bg-[#8299FF]/20'
              : 'bg-[#151D2B] text-[#A1ADBD] border-[#273246] hover:text-[#F1F5F9]'
          }`}
          title={isDemoMode ? 'Demo Mode active (simulated backend responses)' : 'Live API Mode active'}
        >
          <Radio size={13} className={isDemoMode ? 'text-[#8299FF]' : 'text-[#748197]'} />
          <span className="font-medium">
            {isDemoMode ? 'DEMO MODE' : 'LIVE API'}
          </span>
        </button>
        {onToggleTheme && (
          <button
            onClick={onToggleTheme}
            className="flex items-center gap-1.5 px-2.5 py-1 rounded-md text-xs font-medium text-[#A1ADBD] hover:text-[#F1F5F9] bg-[#151D2B] hover:bg-[#1B2637] border border-[#273246] transition-colors cursor-pointer"
            aria-label="Toggle visual theme"
            title={`Active Theme: ${
              currentTheme === 'light'
                ? 'Research Light'
                : currentTheme === 'obsidian'
                ? 'Obsidian Slate'
                : 'NextRole Dark'
            } (Click to switch)`}
          >
            {currentTheme === 'light' ? (
              <Sun size={14} className="text-[#E6B566]" />
            ) : currentTheme === 'obsidian' ? (
              <Palette size={14} className="text-[#A1A1AA]" />
            ) : (
              <Moon size={14} className="text-[#8299FF]" />
            )}
            <span className="hidden md:inline capitalize text-[11px] font-mono">
              {currentTheme === 'light' ? 'Light' : currentTheme === 'obsidian' ? 'Obsidian' : 'Dark'}
            </span>
          </button>
        )}
      </div>
    </header>
  );
}