import type { Meta, StoryObj } from "@storybook/react";
import DeepDive from "@/components/DeepDive";

const meta = {
  title: "Components/DeepDive",
  component: DeepDive,
  parameters: {
    layout: "fullscreen",
  },
  tags: ["autodocs"],
  argTypes: {
    title: {
      control: { type: "text" },
      description: "Main title of the deep dive analysis",
    },
    description: {
      control: { type: "text" },
      description: "Subtitle description of the analysis",
    },
    category: {
      control: { type: "select" },
      options: [
        "Market Research",
        "User Analytics",
        "Performance Review",
        "Growth Analysis",
        "Competitive Analysis",
      ],
      description: "Category badge for the analysis type",
    },
  },
} satisfies Meta<typeof DeepDive>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {
  args: {
    title: "Market Analysis Deep Dive",
    description: "Comprehensive analysis of current market trends and insights",
    category: "Market Research",
    stats: {
      views: 12500,
      likes: 892,
      shares: 234,
    },
    insights: [
      { title: "Growth Rate", value: "+24.5%", trend: 24.5, icon: "trending" },
      { title: "Active Users", value: "45.2K", trend: 12.3, icon: "users" },
      { title: "Engagement", value: "89%", trend: 5.7, icon: "star" },
      { title: "Locations", value: "127", trend: 8.2, icon: "map" },
    ],
    content: {
      overview:
        "This deep dive explores the latest trends and patterns in the market, providing actionable insights for strategic decision-making.",
      keyPoints: [
        "Market growth accelerated by 24.5% in Q4",
        "User engagement reached all-time high of 89%",
        "Geographic expansion into 127 new locations",
        "Strong retention rates across all demographics",
      ],
      analysis:
        "The data reveals a strong upward trajectory with consistent growth across all key metrics. User engagement has particularly improved, indicating successful product-market fit and effective user experience optimization.",
    },
  },
};

export const UserAnalytics: Story = {
  args: {
    title: "User Behavior Analytics",
    description: "In-depth analysis of user engagement and behavior patterns",
    category: "User Analytics",
    stats: {
      views: 8750,
      likes: 456,
      shares: 123,
    },
    insights: [
      { title: "Session Duration", value: "12.4m", trend: 18.2, icon: "trending" },
      { title: "Daily Active", value: "28.9K", trend: -3.1, icon: "users" },
      { title: "Satisfaction", value: "94%", trend: 7.8, icon: "star" },
      { title: "Countries", value: "89", trend: 15.6, icon: "map" },
    ],
    content: {
      overview:
        "Comprehensive analysis of user behavior patterns, engagement metrics, and satisfaction scores across our platform.",
      keyPoints: [
        "Average session duration increased by 18.2% to 12.4 minutes",
        "User satisfaction scores reached 94%, up 7.8% from last quarter",
        "Platform now active in 89 countries with strong engagement",
        "Mobile usage accounts for 67% of all sessions",
      ],
      analysis:
        "User engagement metrics show strong positive trends with increased session duration and satisfaction. The slight decrease in daily active users is offset by higher quality engagement and longer session times.",
    },
  },
};

export const PerformanceReview: Story = {
  args: {
    title: "Q4 Performance Review",
    description: "Quarterly performance analysis and system health metrics",
    category: "Performance Review",
    stats: {
      views: 15200,
      likes: 1024,
      shares: 387,
    },
    insights: [
      { title: "Uptime", value: "99.9%", trend: 0.2, icon: "trending" },
      { title: "Response Time", value: "145ms", trend: -12.5, icon: "trending" },
      { title: "Throughput", value: "2.4M", trend: 34.7, icon: "star" },
      { title: "Regions", value: "12", trend: 0, icon: "map" },
    ],
    content: {
      overview:
        "Detailed performance analysis covering system reliability, response times, and throughput metrics for Q4.",
      keyPoints: [
        "System uptime maintained at 99.9% with minimal downtime",
        "Average response time improved by 12.5% to 145ms",
        "Request throughput increased by 34.7% to 2.4M requests/hour",
        "Infrastructure expanded to 12 global regions",
      ],
      analysis:
        "System performance shows excellent stability with significant improvements in response times and throughput. The infrastructure expansion has successfully supported increased load while maintaining high availability.",
    },
  },
};

export const MinimalData: Story = {
  args: {
    title: "Getting Started Analysis",
    description: "Basic analysis template for new projects",
    category: "Growth Analysis",
    stats: {
      views: 125,
      likes: 12,
      shares: 3,
    },
    insights: [
      { title: "Users", value: "247", trend: 5.2, icon: "users" },
      { title: "Sessions", value: "1.2K", trend: 12.1, icon: "trending" },
    ],
    content: {
      overview:
        "Initial analysis for new project showing early metrics and growth indicators.",
      keyPoints: [
        "Early user adoption showing positive trends",
        "Session engagement above industry average",
      ],
      analysis:
        "Early stage metrics indicate healthy initial growth with room for expansion.",
    },
  },
};
