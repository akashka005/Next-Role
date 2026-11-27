import React, { useState } from 'react';
import {
  Search,
  Filter,
  ArrowUpDown,
  History,
  Trash2,
  ExternalLink,
  ChevronRight,
  Sparkles,
} from 'lucide-react';
import { Card, Button, Badge } from '../components/ui/Common';
import { getHistory, clearHistory, HistoryItem } from '../lib/history';
import { AnalysisResponse, ViewMode } from '../types/analysis';

interface HistoryPageProps {
  onOpenAnalysis: (analysisId: string) => void;
  onNavigate: (view: ViewMode) => void;
  isDemoMode: boolean;
  onNotify: (type: 'success' | 'warning' | 'error' | 'info', message: string) => void;
}

export function HistoryPage({
  onOpenAnalysis,
  onNavigate,
  isDemoMode,
  onNotify,
}: HistoryPageProps) {
  const [searchQuery, setSearchQuery] = useState('');
  const [statusFilter, setStatusFilter] = useState<'all' | 'completed' | 'processing' | 'failed'>('all');
  const [sortOrder, setSortOrder] = useState<'desc' | 'asc'>('desc');
  const [historyItems, setHistoryItems] = useState<HistoryItem[]>(() => getHistory());

  const filteredItems = historyItems
    .filter((item) => {
      const matchesSearch =
        item.role.toLowerCase().includes(searchQuery.toLowerCase()) ||
        item.company.toLowerCase().includes(searchQuery.toLowerCase());
      const matchesStatus = statusFilter === 'all' || item.status === statusFilter;
      return matchesSearch && matchesStatus;
    })
    .sort((a, b) => {
      const cmp = a.date.localeCompare(b.date);
      return sortOrder === 'desc' ? -cmp : cmp;
    });

  const handleClearHistory = () => {
    clearHistory();
    setHistoryItems([]);
    onNotify('info', 'Local analysis history cleared.');
  };

  return (
    <div className="space-y-6 max-w-5xl mx-auto">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 p-5 rounded-xl bg-[#151D2B] border border-[#273246]">
        <div className="space-y-1">
          <div className="flex items-center gap-2">
            <h1 className="text-lg font-bold tracking-tight text-[#F1F5F9]">
              Analysis History & Audits
            </h1>
            <Badge variant="neutral" size="sm">
              Device-Local Storage
            </Badge>
          </div>
          <p className="text-xs text-[#A1ADBD]">
            Review previous role benchmarks, candidate evaluations, and generated interview battlecards.
          </p>
        </div>

        <div className="flex items-center gap-2">
          {historyItems.length > 0 && (
            <Button
              variant="ghost"
              size="sm"
              onClick={handleClearHistory}
              icon={<Trash2 size={14} className="text-[#E77983]" />}
            >
              Clear Local History
            </Button>
          )}
        </div>
      </div>
      <Card className="p-4 flex flex-col sm:flex-row items-center justify-between gap-3">
        <div className="relative w-full sm:w-72">
          <Search size={15} className="absolute left-3 top-2.5 text-[#748197]" />
          <input
            type="text"
            placeholder="Search by role or company..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            className="w-full bg-[#101622] border border-[#273246] focus:border-[#8299FF] text-xs text-[#F1F5F9] pl-9 pr-3 py-2 rounded-lg"
          />
        </div>

        <div className="flex items-center gap-2 w-full sm:w-auto justify-end">
          <div className="flex items-center gap-1.5 text-xs text-[#748197]">
            <Filter size={14} />
            <select
              value={statusFilter}
              onChange={(e: any) => setStatusFilter(e.target.value)}
              className="bg-[#101622] border border-[#273246] text-xs text-[#A1ADBD] px-2.5 py-1.5 rounded-lg focus:outline-hidden"
            >
              <option value="all">All Statuses</option>
              <option value="completed">Completed</option>
              <option value="processing">Processing</option>
              <option value="failed">Failed</option>
            </select>
          </div>

          <Button
            variant="ghost"
            size="sm"
            onClick={() => setSortOrder(sortOrder === 'desc' ? 'asc' : 'desc')}
            icon={<ArrowUpDown size={14} />}
          >
            {sortOrder === 'desc' ? 'Newest' : 'Oldest'}
          </Button>
        </div>
      </Card>
      {filteredItems.length === 0 ? (
        <Card className="p-12 text-center space-y-3">
          <History size={32} className="mx-auto text-[#748197]" />
          <div className="text-sm font-semibold text-[#F1F5F9]">No History Found</div>
          <p className="text-xs text-[#748197] max-w-sm mx-auto">
            {searchQuery
              ? 'No evaluations match your search filter.'
              : 'You have not run any analyses yet. Start an analysis to track and compare career intelligence reports.'}
          </p>
          <div className="pt-2">
            <Button
              variant="primary"
              size="sm"
              onClick={() => onNavigate('analyze')}
            >
              Run New Analysis
            </Button>
          </div>
        </Card>
      ) : (
        <Card className="overflow-hidden">
          <div className="overflow-x-auto">
            <table className="w-full text-left text-xs">
              <thead className="bg-[#101622] text-[#748197] font-mono uppercase tracking-wider border-b border-[#273246]">
                <tr>
                  <th className="py-3 px-4 font-medium">Target Role</th>
                  <th className="py-3 px-4 font-medium">Company</th>
                  <th className="py-3 px-4 font-medium">Date</th>
                  <th className="py-3 px-4 font-medium">Status & Fit</th>
                  <th className="py-3 px-4 font-medium text-right">Actions</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-[#273246] text-[#A1ADBD]">
                {filteredItems.map((item) => (
                  <tr key={item.id} className="hover:bg-[#1B2637]/50 transition-colors">
                    <td className="py-3.5 px-4 font-medium text-[#F1F5F9]">
                      {item.role}
                    </td>
                    <td className="py-3.5 px-4">{item.company}</td>
                    <td className="py-3.5 px-4 font-mono text-[#748197]">{item.date}</td>
                    <td className="py-3.5 px-4">
                      <Badge variant="success" size="sm">
                        {item.status} ({item.matchRate}%)
                      </Badge>
                    </td>
                    <td className="py-3.5 px-4 text-right">
                      <Button
                        variant="secondary"
                        size="sm"
                        onClick={() => onOpenAnalysis(item.id)}
                        icon={<ChevronRight size={14} />}
                      >
                        Open Dossier
                      </Button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </Card>
      )}
    </div>
  );
}