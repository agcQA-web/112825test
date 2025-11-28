import { Card } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Separator } from "@/components/ui/separator";
import { 
  TrendingUp, 
  Users, 
  Calendar, 
  MapPin, 
  Star, 
  Heart,
  Share2,
  ChevronRight 
} from "lucide-react";

interface DeepDiveProps {
  title?: string;
  description?: string;
  category?: string;
  stats?: {
    views?: number;
    likes?: number;
    shares?: number;
  };
  insights?: Array<{
    title: string;
    value: string;
    trend?: number;
    icon?: string;
  }>;
  content?: {
    overview?: string;
    keyPoints?: string[];
    analysis?: string;
  };
}

export default function DeepDive({
  title = "Market Analysis Deep Dive",
  description = "Comprehensive analysis of current market trends and insights",
  category = "Market Research",
  stats = {
    views: 12500,
    likes: 892,
    shares: 234
  },
  insights = [
    { title: "Growth Rate", value: "+24.5%", trend: 24.5, icon: "trending" },
    { title: "Active Users", value: "45.2K", trend: 12.3, icon: "users" },
    { title: "Engagement", value: "89%", trend: 5.7, icon: "star" },
    { title: "Locations", value: "127", trend: 8.2, icon: "map" }
  ],
  content = {
    overview: "This deep dive explores the latest trends and patterns in the market, providing actionable insights for strategic decision-making.",
    keyPoints: [
      "Market growth accelerated by 24.5% in Q4",
      "User engagement reached all-time high of 89%",
      "Geographic expansion into 127 new locations",
      "Strong retention rates across all demographics"
    ],
    analysis: "The data reveals a strong upward trajectory with consistent growth across all key metrics. User engagement has particularly improved, indicating successful product-market fit and effective user experience optimization."
  }
}: DeepDiveProps) {
  const getIcon = (iconName: string) => {
    switch (iconName) {
      case "trending":
        return <TrendingUp className="h-5 w-5" />;
      case "users":
        return <Users className="h-5 w-5" />;
      case "star":
        return <Star className="h-5 w-5" />;
      case "map":
        return <MapPin className="h-5 w-5" />;
      default:
        return <TrendingUp className="h-5 w-5" />;
    }
  };

  return (
    <div className="min-h-screen bg-background p-6 md:p-8">
      <div className="max-w-6xl mx-auto space-y-6">
        {/* Header */}
        <div className="space-y-4">
          <div className="flex items-start justify-between">
            <div className="space-y-2 flex-1">
              <div className="flex items-center gap-2">
                <Badge variant="secondary">{category}</Badge>
                <span className="text-sm text-muted-foreground flex items-center gap-1">
                  <Calendar className="h-3 w-3" />
                  Updated today
                </span>
              </div>
              <h1 className="text-3xl md:text-4xl font-bold text-foreground">
                {title}
              </h1>
              <p className="text-muted-foreground text-lg">
                {description}
              </p>
            </div>
            <div className="flex gap-2">
              <Button variant="ghost" size="icon">
                <Heart className="h-5 w-5" />
              </Button>
              <Button variant="ghost" size="icon">
                <Share2 className="h-5 w-5" />
              </Button>
            </div>
          </div>

          {/* Stats Bar */}
          <Card className="p-4">
            <div className="flex items-center justify-around">
              <div className="text-center">
                <div className="text-2xl font-bold text-foreground">
                  {stats.views?.toLocaleString()}
                </div>
                <div className="text-sm text-muted-foreground">Views</div>
              </div>
              <Separator orientation="vertical" className="h-12" />
              <div className="text-center">
                <div className="text-2xl font-bold text-foreground">
                  {stats.likes?.toLocaleString()}
                </div>
                <div className="text-sm text-muted-foreground">Likes</div>
              </div>
              <Separator orientation="vertical" className="h-12" />
              <div className="text-center">
                <div className="text-2xl font-bold text-foreground">
                  {stats.shares?.toLocaleString()}
                </div>
                <div className="text-sm text-muted-foreground">Shares</div>
              </div>
            </div>
          </Card>
        </div>

        {/* Key Insights Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
          {insights.map((insight, index) => (
            <Card key={index} className="p-6 hover:shadow-lg transition-shadow">
              <div className="space-y-3">
                <div className="flex items-center justify-between">
                  <div className="text-muted-foreground">
                    {insight.icon && getIcon(insight.icon)}
                  </div>
                  {insight.trend && (
                    <Badge 
                      variant={insight.trend > 0 ? "default" : "secondary"}
                      className="text-xs"
                    >
                      {insight.trend > 0 ? "+" : ""}{insight.trend}%
                    </Badge>
                  )}
                </div>
                <div>
                  <div className="text-3xl font-bold text-foreground">
                    {insight.value}
                  </div>
                  <div className="text-sm text-muted-foreground mt-1">
                    {insight.title}
                  </div>
                </div>
              </div>
            </Card>
          ))}
        </div>

        {/* Content Tabs */}
        <Tabs defaultValue="overview" className="w-full">
          <TabsList className="grid w-full grid-cols-3">
            <TabsTrigger value="overview">Overview</TabsTrigger>
            <TabsTrigger value="insights">Key Insights</TabsTrigger>
            <TabsTrigger value="analysis">Analysis</TabsTrigger>
          </TabsList>

          <TabsContent value="overview" className="space-y-4">
            <Card className="p-6">
              <h3 className="text-xl font-semibold mb-4">Overview</h3>
              <p className="text-muted-foreground leading-relaxed">
                {content.overview}
              </p>
            </Card>
          </TabsContent>

          <TabsContent value="insights" className="space-y-4">
            <Card className="p-6">
              <h3 className="text-xl font-semibold mb-4">Key Points</h3>
              <ul className="space-y-3">
                {content.keyPoints?.map((point, index) => (
                  <li key={index} className="flex items-start gap-3">
                    <ChevronRight className="h-5 w-5 text-primary mt-0.5 flex-shrink-0" />
                    <span className="text-muted-foreground">{point}</span>
                  </li>
                ))}
              </ul>
            </Card>
          </TabsContent>

          <TabsContent value="analysis" className="space-y-4">
            <Card className="p-6">
              <h3 className="text-xl font-semibold mb-4">Detailed Analysis</h3>
              <p className="text-muted-foreground leading-relaxed">
                {content.analysis}
              </p>
              <div className="mt-6 pt-6 border-t">
                <Button className="w-full md:w-auto">
                  Download Full Report
                  <ChevronRight className="ml-2 h-4 w-4" />
                </Button>
              </div>
            </Card>
          </TabsContent>
        </Tabs>

        {/* Related Topics */}
        <Card className="p-6">
          <h3 className="text-xl font-semibold mb-4">Related Topics</h3>
          <div className="flex flex-wrap gap-2">
            <Badge variant="outline" className="cursor-pointer hover:bg-accent">
              Market Trends
            </Badge>
            <Badge variant="outline" className="cursor-pointer hover:bg-accent">
              User Behavior
            </Badge>
            <Badge variant="outline" className="cursor-pointer hover:bg-accent">
              Growth Strategy
            </Badge>
            <Badge variant="outline" className="cursor-pointer hover:bg-accent">
              Analytics
            </Badge>
            <Badge variant="outline" className="cursor-pointer hover:bg-accent">
              Performance
            </Badge>
          </div>
        </Card>
      </div>
    </div>
  );
}
