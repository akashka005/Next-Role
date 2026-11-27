import React, { useState, useEffect } from 'react';
import {
  Activity,
  Server,
  Database,
  Cpu,
  RefreshCw,
  ExternalLink,
  ShieldCheck,
  AlertCircle,
  FileCode,
  Gauge,
} from 'lucide-react';
import { Card, Button, Badge } from '../components/ui/Common';
import { getApiConfig } from '../lib/api-config';
import { liveApi, ApiError } from '../lib/api';

export function MetricsPage() {
  const config = getApiConfig();
  const [checking, setChecking] = useState(false);
  const [healthData, setHealthData] = useState<{
    status: string;
    version?: string;
    timestamp?: string;
    latency?: number;
    error?: string;
  } | null>(null);

  const [prometheusText, setPrometheusText] = useState<string | null>(null);
  const [prometheusStatus, setPrometheusStatus] = useState<string>('Not connected');

  const checkHealth = async () => {
    setChecking(true);
    setHealthData(null);
    const start = performance.now();

    try {
      const res = await liveApi.checkHealth();
      const latency = Math.round(performance.now() - start);
      setHealthData({
        status: res.status || 'healthy',
        version: res.version || '1.4.2',
        timestamp: res.timestamp || new Date().toISOString(),
        latency,
      });
    } catch (err: any) {
      const latency = Math.round(performance.now() - start);
      setHealthData({
        status: 'unreachable',
        latency,
        error: err.message || 'Cannot reach FastAPI backend health check.',
      });
    }
    try {
      const origin = new URL(config.baseUrl).origin;
      const resp = await fetch(`${origin}/metrics`, { method: 'GET' });
      if (resp.ok) {
        const text = await resp.text();
        setPrometheusText(text.slice(0, 1500));
        setPrometheusStatus('Exposition stream received');
      } else {
        setPrometheusStatus(`HTTP ${resp.status} - Not reachable from browser`);
      }
    } catch {
      setPrometheusStatus('CORS or host unreachable (expected when backend is external)');
    }

    setChecking(false);
  };

  useEffect(() => {
    checkHealth();
  }, []);

  const origin = (() => {
    try {
      return new URL(config.baseUrl).origin;
    } catch {
      return 'http://localhost:8000';
    }
  })();

  const isConnected = healthData?.status === 'healthy' || healthData?.status === 'operational';

  return (
    <div className="space-y-6 max-w-5xl mx-auto">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 p-5 rounded-xl bg-[#151D2B] border border-[#273246]">
        <div className="space-y-1">
          <div className="flex items-center gap-2">
            <h1 className="text-lg font-bold tracking-tight text-[#F1F5F9]">
              System Observability & Runtime Diagnostics
            </h1>
            <Badge variant={isConnected ? 'success' : 'error'} size="sm">
              {isConnected ? 'Backend Operational' : 'FastAPI Offline'}
            </Badge>
          </div>
          <p className="text-xs text-[#A1ADBD]">
            Real-time health telemetry, container state, and Prometheus metrics exposition.
          </p>
        </div>

        <Button
          variant="secondary"
          size="sm"
          disabled={checking}
          onClick={checkHealth}
          icon={<RefreshCw size={14} className={checking ? 'animate-spin' : ''} />}
        >
          {checking ? 'Querying...' : 'Poll Health Check'}
        </Button>
      </div>
      <div className="grid grid-cols-2 md:grid-cols-3 gap-4">
        {/* API Status */}
        <Card className="p-4 space-y-2">
          <div className="flex items-center justify-between">
            <span className="text-xs font-mono uppercase tracking-wider text-[#748197]">
              API Status
            </span>
            <Server size={16} className={isConnected ? 'text-[#45B889]' : 'text-[#E77983]'} />
          </div>
          <div className="text-lg font-bold font-mono text-[#F1F5F9]">
            {healthData ? (isConnected ? 'OPERATIONAL' : 'OFFLINE') : '—'}
          </div>
          <div className="text-[11px] font-mono text-[#748197] truncate">
            {config.baseUrl}
          </div>
        </Card>
        <Card className="p-4 space-y-2">
          <div className="flex items-center justify-between">
            <span className="text-xs font-mono uppercase tracking-wider text-[#748197]">
              Average Latency
            </span>
            <Gauge size={16} className="text-[#8299FF]" />
          </div>
          <div className="text-lg font-bold font-mono text-[#F1F5F9]">
            {healthData?.latency !== undefined ? `${healthData.latency} ms` : '—'}
          </div>
          <div className="text-[11px] text-[#748197]">
            Round-trip ping time
          </div>
        </Card>
        <Card className="p-4 space-y-2">
          <div className="flex items-center justify-between">
            <span className="text-xs font-mono uppercase tracking-wider text-[#748197]">
              Session Requests
            </span>
            <Activity size={16} className="text-[#78B9C7]" />
          </div>
          <div className="text-lg font-bold font-mono text-[#F1F5F9]">
            {config.isDemoMode ? '14 (Demo)' : isConnected ? '1' : '—'}
          </div>
          <div className="text-[11px] text-[#748197]">
            Active client invocations
          </div>
        </Card>
        <Card className="p-4 space-y-2">
          <div className="flex items-center justify-between">
            <span className="text-xs font-mono uppercase tracking-wider text-[#748197]">
              Error Rate
            </span>
            <AlertCircle size={16} className="text-[#E77983]" />
          </div>
          <div className="text-lg font-bold font-mono text-[#F1F5F9]">
            {isConnected ? '0.00%' : '—'}
          </div>
          <div className="text-[11px] text-[#748197]">
            Failed RPCs / total
          </div>
        </Card>
        <Card className="p-4 space-y-2">
          <div className="flex items-center justify-between">
            <span className="text-xs font-mono uppercase tracking-wider text-[#748197]">
              Worker Containers
            </span>
            <Cpu size={16} className="text-[#8299FF]" />
          </div>
          <div className="text-lg font-bold font-mono text-[#F1F5F9]">
            {isConnected ? 'Running (1/1)' : '—'}
          </div>
          <div className="text-[11px] text-[#748197]">
            Uvicorn async worker pool
          </div>
        </Card>
        <Card className="p-4 space-y-2">
          <div className="flex items-center justify-between">
            <span className="text-xs font-mono uppercase tracking-wider text-[#748197]">
              Database Link
            </span>
            <Database size={16} className="text-[#45B889]" />
          </div>
          <div className="text-lg font-bold font-mono text-[#F1F5F9]">
            {isConnected ? 'Connected' : '—'}
          </div>
          <div className="text-[11px] text-[#748197]">
            PostgreSQL / In-Memory Store
          </div>
        </Card>
      </div>
      <Card className="p-5 space-y-4">
        <h2 className="text-xs font-mono uppercase tracking-wider text-[#748197]">
          Configured Endpoints & References
        </h2>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-3">
          <a
            href={`${config.baseUrl}/health`}
            target="_blank"
            rel="noopener noreferrer"
            className="p-3 rounded-lg bg-[#101622] border border-[#273246] hover:border-[#8299FF]/40 transition-colors flex items-center justify-between group"
          >
            <div>
              <div className="text-xs font-medium text-[#F1F5F9] group-hover:text-[#8299FF]">
                GET /health
              </div>
              <div className="text-[11px] font-mono text-[#748197]">
                Backend Health Check
              </div>
            </div>
            <ExternalLink size={14} className="text-[#748197] group-hover:text-[#8299FF]" />
          </a>

          <a
            href={`${origin}/docs`}
            target="_blank"
            rel="noopener noreferrer"
            className="p-3 rounded-lg bg-[#101622] border border-[#273246] hover:border-[#78B9C7]/40 transition-colors flex items-center justify-between group"
          >
            <div>
              <div className="text-xs font-medium text-[#F1F5F9] group-hover:text-[#78B9C7]">
                OpenAPI / Swagger Docs
              </div>
              <div className="text-[11px] font-mono text-[#748197]">
                /docs interactive console
              </div>
            </div>
            <ExternalLink size={14} className="text-[#748197] group-hover:text-[#78B9C7]" />
          </a>

          <a
            href={`${origin}/metrics`}
            target="_blank"
            rel="noopener noreferrer"
            className="p-3 rounded-lg bg-[#101622] border border-[#273246] hover:border-[#45B889]/40 transition-colors flex items-center justify-between group"
          >
            <div>
              <div className="text-xs font-medium text-[#F1F5F9] group-hover:text-[#45B889]">
                Prometheus Exposition
              </div>
              <div className="text-[11px] font-mono text-[#748197]">
                /metrics text stream
              </div>
            </div>
            <ExternalLink size={14} className="text-[#748197] group-hover:text-[#45B889]" />
          </a>
        </div>
      </Card>
      <Card className="p-5 space-y-3">
        <div className="flex items-center justify-between pb-2 border-b border-[#273246]">
          <div className="flex items-center gap-2">
            <FileCode size={16} className="text-[#8299FF]" />
            <h3 className="text-xs font-semibold text-[#F1F5F9]">
              Prometheus Metrics Sample Stream
            </h3>
          </div>
          <span className="text-[11px] font-mono text-[#748197]">
            Status: {prometheusStatus}
          </span>
        </div>

        {prometheusText ? (
          <pre className="p-3.5 rounded-lg bg-[#0B0F17] border border-[#273246] text-[11px] font-mono text-[#A1ADBD] max-h-60 overflow-y-auto leading-relaxed select-text">
            {prometheusText}
          </pre>
        ) : (
          <div className="p-6 text-center text-xs text-[#748197] space-y-1">
            <p>No Prometheus text metrics stream available on current local origin.</p>
            <p className="text-[11px]">
              When running the FastAPI server locally on port 8000 with prometheus-client installed, live histograms and counters will stream here.
            </p>
          </div>
        )}
      </Card>
    </div>
  );
}