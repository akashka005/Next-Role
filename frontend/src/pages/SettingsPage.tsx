import React, { useState } from 'react';
import {
  Radio,
  RotateCcw,
  ShieldAlert,
  Palette,
} from 'lucide-react';
import { Card, Button, Badge } from '../components/ui/Common';
import { ThemeSelector, DEFAULT_THEMES } from '../components/ui/ThemeSelector';
import { ApiConfig } from '../types/analysis';
import { resetApiConfig } from '../lib/api-config';

interface SettingsPageProps {
  config: ApiConfig;
  onSaveConfig: (updated: ApiConfig) => void;
  onPingBackend: (url: string) => Promise<{ success: boolean; message: string; latency?: number }>;
  onNotify: (type: 'success' | 'warning' | 'error' | 'info', message: string) => void;
  currentTheme?: string;
  onThemeChange?: (theme: string) => void;
}

export function SettingsPage({
  config,
  onSaveConfig,
  onPingBackend,
  onNotify,
  currentTheme = 'dark',
  onThemeChange,
}: SettingsPageProps) {
  const [isDemoMode, setIsDemoMode] = useState(config.isDemoMode);
  const [selectedTheme, setSelectedTheme] = useState(currentTheme);

  const handleSave = () => {
    onSaveConfig({
      baseUrl: config.baseUrl,
      isDemoMode,
      githubRepoUrl: config.githubRepoUrl,
    });
    onNotify('success', 'Settings saved.');
  };

  const handleReset = () => {
    const def = resetApiConfig();
    setIsDemoMode(def.isDemoMode);
    setSelectedTheme('dark');
    onThemeChange?.('dark');
    onNotify('info', 'Default settings restored.');
  };

  return (
    <div className="space-y-6 max-w-4xl mx-auto animate-in fade-in duration-200">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 p-5 rounded-xl bg-[#151D2B] border border-[#273246] ethereal-glow-border">
        <div className="space-y-1">
          <div className="flex items-center gap-2">
            <h1 className="text-lg font-bold tracking-tight text-[#F1F5F9]">
              Platform Configuration & Settings
            </h1>
            <Badge variant="accent" size="sm">
              Runtime Synchronized
            </Badge>
          </div>
          <p className="text-xs text-[#A1ADBD]">
            Configure appearance themes and workspace preferences.
          </p>
        </div>

        <Button
          variant="primary"
          size="md"
          onClick={handleSave}
        >
          Save Changes
        </Button>
      </div>
      <div className="space-y-6">
        <Card className="p-5 space-y-4">
          <div className="flex items-center gap-2.5 pb-2 border-b border-[#273246]">
            <Palette size={18} className="text-[#8299FF]" />
            <div>
              <h2 className="text-sm font-semibold text-[#F1F5F9]">
                Visual Theme & Color Palette
              </h2>
              <p className="text-xs text-[#748197]">
                Switch between curated laboratory palettes with live preview cards.
              </p>
            </div>
          </div>

          <div className="pt-2">
            <ThemeSelector
              themes={DEFAULT_THEMES}
              value={selectedTheme}
              onChange={(themeVal) => {
                setSelectedTheme(themeVal);
                onThemeChange?.(themeVal);
                onNotify('success', `Theme switched to ${themeVal}.`);
              }}
            />
          </div>
        </Card>
        <Card className="p-5 space-y-4">
          <div className="flex items-center gap-2.5 pb-2 border-b border-[#273246]">
            <Radio size={18} className="text-[#78B9C7]" />
            <div>
              <h2 className="text-sm font-semibold text-[#F1F5F9]">
                Demo Mode Simulation
              </h2>
              <p className="text-xs text-[#748197]">
                Run full interactive walkthroughs with pre-loaded engineering fixtures.
              </p>
            </div>
          </div>

          <div className="flex items-center justify-between p-4 rounded-xl bg-[#101622] border border-[#273246]">
            <div className="space-y-0.5">
              <div className="text-xs font-medium text-[#F1F5F9]">
                Enable Demo Mode Fixtures
              </div>
              <div className="text-[11px] text-[#748197]">
                When enabled, intake and analysis use realistic mock resumes and job descriptions without requiring a running Python backend.
              </div>
            </div>

            <label className="relative inline-flex items-center cursor-pointer shrink-0 ml-4">
              <input
                type="checkbox"
                checked={isDemoMode}
                onChange={(e) => setIsDemoMode(e.target.checked)}
                className="sr-only peer"
              />
              <div className="w-11 h-6 bg-[#273246] peer-focus:outline-hidden rounded-full peer peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:rounded-full after:h-5 after:w-5 after:transition-all peer-checked:bg-[#8299FF]"></div>
            </label>
          </div>
        </Card>
        <div className="p-4 rounded-xl bg-[#151D2B] border border-[#273246] flex items-center justify-between gap-4">
          <div className="flex items-center gap-2.5 text-xs text-[#748197]">
            <ShieldAlert size={16} className="text-[#8299FF] shrink-0" />
            <span>
              Zero Frontend Secrets: All LLM provider keys and database credentials remain securely on the server-side proxy.
            </span>
          </div>

          <Button
            variant="ghost"
            size="sm"
            onClick={handleReset}
            icon={<RotateCcw size={14} />}
          >
            Reset Defaults
          </Button>
        </div>
      </div>
    </div>
  );
}