"use client";

import {
  ArrowDownToLine,
  ArrowUp,
  BookImage,
  FileImage,
  Film,
  ImageIcon,
  RefreshCw,
  ShieldCheck,
  ThumbsUp,
  Users,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { StatCard } from "@/components/stat-card";
import { useAnalyticsOverview, useContentTotals } from "@/lib/api/analytics.api";
import { ActiveSubscribersChart } from "@/components/charts-and-graphs/ActiveSubscribersChart";
import { PostsCreatedChart } from "@/components/charts-and-graphs/PostsCreatedChart";
import { PostUpvotesChart } from "@/components/charts-and-graphs/PostUpvotesChart";
import { PostDownloadsChart } from "@/components/charts-and-graphs/PostDownloadsChart";

export default function DashboardPage() {
  const {
    data: overview,
    isLoading: overviewLoading,
    isFetching: overviewFetching,
    refetch: refetchOverview,
  } = useAnalyticsOverview();

  const {
    data: contentTotals,
    isLoading: contentTotalsLoading,
    isFetching: contentTotalsFetching,
    refetch: refetchContentTotals,
  } = useContentTotals();

  const isFetching = overviewFetching || contentTotalsFetching;

  const statCards = [
    {
      key: "totalUsers",
      label: "Total Users",
      value: overview?.totalUsers ?? 0,
      description: "All registered accounts",
      icon: Users,
      isLoading: overviewLoading,
    },
    {
      key: "verifiedAgents",
      label: "Verified Agents",
      value: overview?.verifiedAgents ?? 0,
      description: "Identity-approved agents",
      icon: ShieldCheck,
      isLoading: overviewLoading,
    },
    {
      key: "activeSubscribers",
      label: "Active Subscribers",
      value: overview?.activeSubscribers ?? 0,
      description: "Currently subscribed users",
      icon: ArrowUp,
      isLoading: overviewLoading,
    },
    {
      key: "totalPosts",
      label: "Total Posts",
      value: contentTotals?.totalPosts ?? overview?.totalPosts ?? 0,
      description: "All published content",
      icon: FileImage,
      isLoading: contentTotalsLoading && overviewLoading,
    },
    {
      key: "totalPictures",
      label: "Total Pictures",
      value: contentTotals?.totalPictures ?? 0,
      description: "Uploaded photo media",
      icon: ImageIcon,
      isLoading: contentTotalsLoading,
    },
    {
      key: "totalVideos",
      label: "Total Videos",
      value: contentTotals?.totalVideos ?? 0,
      description: "Uploaded video media",
      icon: Film,
      isLoading: contentTotalsLoading,
    },
    {
      key: "totalFrames",
      label: "Total Frames",
      value: contentTotals?.totalFrames ?? 0,
      description: "All created frames",
      icon: BookImage,
      isLoading: contentTotalsLoading,
    },
    {
      key: "totalUpvotes",
      label: "Total Upvotes",
      value: overview?.totalUpvotes ?? 0,
      description: "Engagement across posts",
      icon: ThumbsUp,
      isLoading: overviewLoading,
    },
    {
      key: "totalDownloads",
      label: "Total Downloads",
      value: overview?.totalDownloads ?? 0,
      description: "Content downloaded",
      icon: ArrowDownToLine,
      isLoading: overviewLoading,
    },
  ];

  const handleRefresh = () => {
    refetchOverview();
    refetchContentTotals();
  };

  return (
    <div className="space-y-6 p-6">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-bold tracking-tight">Overview</h1>
          <p className="text-sm text-muted-foreground">
            Key metrics across the platform
          </p>
        </div>
        <Button
          variant="outline"
          size="sm"
          onClick={handleRefresh}
          disabled={isFetching}
          className="gap-2"
        >
          <RefreshCw className={`size-4 ${isFetching ? "animate-spin" : ""}`} />
          Refresh
        </Button>
      </div>

      {/* Stat grid */}
      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-3">
        {statCards.map(({ key, label, value, description, icon, isLoading }) => (
          <StatCard
            key={key}
            label={label}
            value={value}
            description={description}
            icon={icon}
            isLoading={isLoading}
            gradient
          />
        ))}
      </div>

      {/* Charts */}
      <div className="grid grid-cols-1 gap-6 lg:grid-cols-2">
        <ActiveSubscribersChart />
        <PostsCreatedChart />
        <PostUpvotesChart />
        <PostDownloadsChart />
      </div>
    </div>
  );
}

