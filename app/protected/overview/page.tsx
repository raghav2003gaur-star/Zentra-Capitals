import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { TrendingUp, TrendingDown, DollarSign, Users, Activity, ArrowUpRight } from "lucide-react"
import { createClient } from "@/lib/supabase/server"
import { OverviewChart } from "@/components/dashboard/overview-chart"
import { RecentPayments } from "@/components/dashboard/recent-payments"

export default async function OverviewPage() {
  const supabase = await createClient()

  // Fetch some summary data (mocked for now as we don't have many transactions)
  const stats = [
    {
      title: "Total Revenue",
      value: "$128,430.00",
      description: "+12.5% from last month",
      icon: DollarSign,
      trend: "up",
    },
    {
      title: "Active Users",
      value: "2,430",
      description: "+180 new this week",
      icon: Users,
      trend: "up",
    },
    {
      title: "Success Rate",
      value: "99.4%",
      description: "-0.1% from yesterday",
      icon: Activity,
      trend: "down",
    },
    {
      title: "Pending Balance",
      value: "$12,234.00",
      description: "Available in 2 days",
      icon: DollarSign,
      trend: "up",
    },
  ]

  return (
    <div className="space-y-8">
      <div>
        <h1 className="text-3xl font-bold tracking-tight">Overview</h1>
        <p className="text-muted-foreground">Monitor your financial health and transaction trends.</p>
      </div>

      <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-4">
        {stats.map((stat, i) => (
          <Card key={i} className="border-border/40 shadow-sm">
            <CardHeader className="flex flex-row items-center justify-between pb-2">
              <CardTitle className="text-sm font-medium text-muted-foreground">{stat.title}</CardTitle>
              <stat.icon className="h-4 w-4 text-muted-foreground" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold">{stat.value}</div>
              <div className="flex items-center pt-1">
                {stat.trend === "up" ? (
                  <TrendingUp className="mr-1 h-3 w-3 text-emerald-500" />
                ) : (
                  <TrendingDown className="mr-1 h-3 w-3 text-rose-500" />
                )}
                <span className={stat.trend === "up" ? "text-xs text-emerald-500" : "text-xs text-rose-500"}>
                  {stat.description}
                </span>
              </div>
            </CardContent>
          </Card>
        ))}
      </div>

      <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-7">
        <Card className="md:col-span-4 border-border/40 shadow-sm">
          <CardHeader>
            <CardTitle>Revenue Trends</CardTitle>
          </CardHeader>
          <CardContent className="pl-2">
            <OverviewChart />
          </CardContent>
        </Card>
        <Card className="md:col-span-3 border-border/40 shadow-sm">
          <CardHeader className="flex flex-row items-center justify-between">
            <CardTitle>Recent Payments</CardTitle>
            <a href="/protected/payments" className="text-xs text-primary hover:underline flex items-center">
              View all <ArrowUpRight className="ml-1 h-3 w-3" />
            </a>
          </CardHeader>
          <CardContent>
            <RecentPayments />
          </CardContent>
        </Card>
      </div>
    </div>
  )
}
