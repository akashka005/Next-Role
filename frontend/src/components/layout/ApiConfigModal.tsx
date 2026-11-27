import React, { useState } from 'react';
import { X, CheckCircle2, AlertCircle, RefreshCw, Globe, RotateCcw } from 'lucide-react';
import { ApiConfig } from '../../types/analysis';
import { Button, Badge } from '../ui/Common';
import { resetApiConfig } from '../../lib/api-config';

interface ApiConfigModalProps {
  isOpen: boolean;
  onClose: () => void;
  config: ApiConfig;
  onSave: (config: ApiConfig) => void;
  onPingBackend: (url: string) => Promise<{ success: boolean; message: string; latency?: number }>;
}

export function ApiConfigModal({
  isOpen,
  onClose,
  config,
  onSave,
  onPingBackend,
}: ApiConfigModalProps) {
  const [baseUrl, setBaseUrl] = useState(config.baseUrl);
  const [isDemoMode, setIsDemoMode] = useState(config.isDemoMode);
  const [githubRepoUrl, setGithubRepoUrl] = useState(config.githubRepoUrl);
  const [testing, setTesting] = useState(false);
  const [testResult, setTestResult] = useState<{
    success: boolean;
    message: string;
    latency?: number;
  } | null>(null);
  const [validationError, setValidationError] = useState<string | null>(null);

  if (!isOpen) return null;

  const handleTestConnection = async () => {
    setValidationError(null);
    setTestResult(null);
    try {
      new URL(baseUrl);
    } catch {
      setValidationError('Please enter a valid HTTP or HTTPS base URL.');
      return;
    }

    setTesting(true);
    const result = await onPingBackend(baseUrl);
    setTesting(false);
    setTestResult(result);
  };

  const handleSave = () => {
    try {
      new URL(baseUrl);
    } catch {
      setValidationError('Please enter a valid HTTP or HTTPS base URL.');
      return;
    }

    onSave({
      baseUrl: baseUrl.trim(),
      isDemoMode,
      githubRepoUrl: githubRepoUrl.trim(),
    });
    onClose();
  };

  const handleReset = () => {
    const def = resetApiConfig();
    setBaseUrl(def.baseUrl);
    setIsDemoMode(def.isDemoMode);
    setGithubRepoUrl(def.githubRepoUrl);
    setTestResult(null);
    setValidationError(null);
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-[#0B0F17]/80 backdrop-blur-xs">
      <div className="bg-[#151D2B] border border-[#273246] rounded-xl w-full max-w-lg shadow-2xl overflow-hidden animate-in fade-in zoom-in-95 duration-150">
        {/* Header */}
        <div className="px-5 py-4 border-b border-[#273246] flex items-center justify-between">
          <div className="flex items-center gap-2.5">
            <div className="w-7 h-7 rounded-lg bg-[#1B2637] flex items-center justify-center text-[#8299FF]">
              <Globe size={16} />
            </div>
            <div>
              <h2 className="text-sm font-semibold text-[#F1F5F9]">API Integration Configuration</h2>
              <p className="text-xs text-[#748197]">FastAPI backend connection settings</p>
            </div>
          </div>
          <button
            onClick={onClose}
            className="text-[#748197] hover:text-[#F1F5F9] p-1.5 rounded-lg hover:bg-[#1B2637] transition-colors cursor-pointer"
          >
            <X size={18} />
          </button>
        </div>
        <div className="p-5 space-y-4">
          <div className="space-y-1.5">
            <label className="block text-xs font-medium text-[#A1ADBD]">
              FastAPI Base URL
            </label>
            <input
              type="text"
              value={baseUrl}
              onChange={(e) => {
                setBaseUrl(e.target.value);
                setValidationError(null);
              }}
              placeholder="http://localhost:8000/api/v1"
              className="w-full bg-[#101622] border border-[#273246] focus:border-[#8299FF] focus:outline-hidden text-[#F1F5F9] text-xs font-mono px-3 py-2 rounded-lg transition-colors"
            />
            <p className="text-[11px] text-[#748197]">
              Default: <code className="text-[#8299FF]">http://localhost:8000/api/v1</code>. Can also be set via <code className="text-[#748197]">VITE_API_BASE_URL</code>.
            </p>
          </div>
          <div className="flex items-center gap-2">
            <Button
              variant="outline"
              size="sm"
              disabled={testing}
              onClick={handleTestConnection}
              icon={<RefreshCw size={14} className={testing ? 'animate-spin' : ''} />}
            >
              {testing ? 'Testing...' : 'Test Connection'}
            </Button>
            {testResult && (
              <div
                className={`flex items-center gap-1.5 text-xs font-mono ${
                  testResult.success ? 'text-[#45B889]' : 'text-[#E77983]'
                }`}
              >
                {testResult.success ? (
                  <CheckCircle2 size={14} />
                ) : (
                  <AlertCircle size={14} />
                )}
                <span>
                  {testResult.message}
                  {testResult.latency !== undefined && ` (${testResult.latency}ms)`}
                </span>
              </div>
            )}
          </div>

          {validationError && (
            <div className="text-xs text-[#E77983] flex items-center gap-1 font-mono">
              <AlertCircle size={13} />
              <span>{validationError}</span>
            </div>
          )}
          <div className="pt-2 border-t border-[#273246]">
            <div className="flex items-center justify-between p-3 rounded-lg bg-[#101622] border border-[#273246]">
              <div>
                <div className="text-xs font-medium text-[#F1F5F9]">Demo Mode</div>
                <div className="text-[11px] text-[#748197]">
                  Use deterministic mock engineering fixtures without a live backend
                </div>
              </div>
              <label className="relative inline-flex items-center cursor-pointer">
                <input
                  type="checkbox"
                  checked={isDemoMode}
                  onChange={(e) => setIsDemoMode(e.target.checked)}
                  className="sr-only peer"
                />
                <div className="w-9 h-5 bg-[#273246] peer-focus:outline-hidden rounded-full peer peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:rounded-full after:h-4 after:w-4 after:transition-all peer-checked:bg-[#8299FF]"></div>
              </label>
            </div>
          </div>
          <div className="space-y-1.5">
            <label className="block text-xs font-medium text-[#A1ADBD]">
              Backend Repository
            </label>
            <input
              type="text"
              value={githubRepoUrl}
              onChange={(e) => setGithubRepoUrl(e.target.value)}
              placeholder="https://github.com/..."
              className="w-full bg-[#101622] border border-[#273246] focus:border-[#8299FF] focus:outline-hidden text-[#F1F5F9] text-xs font-mono px-3 py-2 rounded-lg transition-colors"
            />
          </div>
        </div>
        <div className="px-5 py-3 border-t border-[#273246] bg-[#101622] flex items-center justify-between">
          <Button
            variant="ghost"
            size="sm"
            onClick={handleReset}
            icon={<RotateCcw size={14} />}
          >
            Reset Defaults
          </Button>
          <div className="flex items-center gap-2">
            <Button variant="ghost" size="sm" onClick={onClose}>
              Cancel
            </Button>
            <Button variant="primary" size="sm" onClick={handleSave}>
              Save Settings
            </Button>
          </div>
        </div>
      </div>
    </div>
  );
}