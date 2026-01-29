'use client';

import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Progress } from '@/components/ui/progress';
import { Badge } from '@/components/ui/badge';
import { Activity, TrendingUp, Calendar, AlertCircle } from 'lucide-react';
import type { ApiUsageInfo } from '@/lib/types';

interface ApiUsageDisplayProps {
  apiUsage?: ApiUsageInfo;
  className?: string;
}

export function ApiUsageDisplay({ apiUsage, className }: ApiUsageDisplayProps) {
  if (!apiUsage) {
    return null;
  }

  const { used, remaining, limit, percentageUsed, provider, resetDate } = apiUsage;

  // Determine status color based on usage percentage
  const getStatusColor = (percentage: number) => {
    if (percentage >= 90) return 'destructive';
    if (percentage >= 75) return 'warning';
    if (percentage >= 50) return 'default';
    return 'success';
  };

  const getStatusText = (percentage: number) => {
    if (percentage >= 90) return 'Critical';
    if (percentage >= 75) return 'High Usage';
    if (percentage >= 50) return 'Moderate';
    return 'Healthy';
  };

  const statusColor = getStatusColor(percentageUsed);
  const statusText = getStatusText(percentageUsed);

  const getProgressColor = (percentage: number) => {
    if (percentage >= 90) return 'bg-red-500';
    if (percentage >= 75) return 'bg-yellow-500';
    if (percentage >= 50) return 'bg-orange-500';
    return 'bg-green-500';
  };

  return (
    <Card className={className}>
      <CardHeader className="pb-3">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-2">
            <Activity className="h-5 w-5 text-primary" />
            <CardTitle className="text-lg">API Usage</CardTitle>
          </div>
          <Badge variant={statusColor as any}>{statusText}</Badge>
        </div>
        <CardDescription>
          {provider ? `${provider.toUpperCase()} API` : 'Current API'} searches used this month
        </CardDescription>
      </CardHeader>
      <CardContent className="space-y-4">
        {/* Usage Bar */}
        <div className="space-y-2">
          <div className="flex items-center justify-between text-sm">
            <span className="font-medium">
              {used.toLocaleString()} / {limit.toLocaleString()} searches
            </span>
            <span className="text-muted-foreground">{percentageUsed}%</span>
          </div>
          <div className="relative">
            <Progress value={percentageUsed} className="h-3" />
            <div
              className={`absolute top-0 left-0 h-3 rounded-full ${getProgressColor(percentageUsed)}`}
              style={{ width: `${Math.min(percentageUsed, 100)}%` }}
            />
          </div>
        </div>

        {/* Stats Grid */}
        <div className="grid grid-cols-2 gap-4 pt-2">
          {/* Remaining Searches */}
          <div className="space-y-1">
            <div className="flex items-center gap-1.5 text-xs text-muted-foreground">
              <TrendingUp className="h-3.5 w-3.5" />
              <span>Remaining</span>
            </div>
            <div className="text-2xl font-bold">{remaining.toLocaleString()}</div>
            <p className="text-xs text-muted-foreground">searches left</p>
          </div>

          {/* Reset Date */}
          {resetDate && (
            <div className="space-y-1">
              <div className="flex items-center gap-1.5 text-xs text-muted-foreground">
                <Calendar className="h-3.5 w-3.5" />
                <span>Resets</span>
              </div>
              <div className="text-sm font-medium">
                {new Date(resetDate).toLocaleDateString()}
              </div>
              <p className="text-xs text-muted-foreground">
                {Math.ceil(
                  (new Date(resetDate).getTime() - Date.now()) / (1000 * 60 * 60 * 24)
                )}{' '}
                days
              </p>
            </div>
          )}
        </div>

        {/* Warning Message */}
        {percentageUsed >= 75 && (
          <div className="flex items-start gap-2 rounded-lg border border-yellow-500/50 bg-yellow-500/10 p-3 text-sm">
            <AlertCircle className="h-4 w-4 text-yellow-500 mt-0.5 flex-shrink-0" />
            <div>
              <p className="font-medium text-yellow-700 dark:text-yellow-500">
                {percentageUsed >= 90
                  ? 'API limit almost reached!'
                  : 'High API usage detected'}
              </p>
              <p className="text-xs text-yellow-600/80 dark:text-yellow-500/80 mt-1">
                {percentageUsed >= 90
                  ? 'Only ' + remaining + ' searches remaining. Consider upgrading your plan or adding more API keys.'
                  : 'You\'ve used ' + percentageUsed + '% of your monthly limit. Monitor your usage to avoid interruptions.'}
              </p>
            </div>
          </div>
        )}

        {/* Success Message */}
        {percentageUsed < 50 && (
          <div className="flex items-start gap-2 rounded-lg border border-green-500/50 bg-green-500/10 p-3 text-sm">
            <Activity className="h-4 w-4 text-green-500 mt-0.5 flex-shrink-0" />
            <div>
              <p className="font-medium text-green-700 dark:text-green-500">
                Healthy API usage
              </p>
              <p className="text-xs text-green-600/80 dark:text-green-500/80 mt-1">
                You have {remaining.toLocaleString()} searches remaining ({100 - percentageUsed}% of your limit).
              </p>
            </div>
          </div>
        )}
      </CardContent>
    </Card>
  );
}
