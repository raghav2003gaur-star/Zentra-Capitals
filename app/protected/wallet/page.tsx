import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Progress } from "@/components/ui/progress"
import { Wallet, ArrowUpCircle, ArrowDownCircle, Banknote, Landmark, CreditCard, ExternalLink } from "lucide-react"

export default function WalletPage() {
  const walletStats = [
    {
      title: "Available Balance",
      value: "$42,450.50",
      icon: Wallet,
      color: "text-emerald-500",
      description: "Ready for immediate withdrawal",
    },
    {
      title: "Pending Balance",
      value: "$8,120.00",
      icon: Landmark,
      color: "text-amber-500",
      description: "Clearing in 2-3 business days",
    },
    {
      title: "Lifetime Earnings",
      value: "$284,900.00",
      icon: Banknote,
      color: "text-primary",
      description: "Total volume processed",
    },
  ]

  const withdrawalHistory = [
    {
      id: "wd_9201",
      amount: "$5,000.00",
      status: "completed",
      date: "May 10, 2025",
      destination: "Chase Bank (•••• 9012)",
    },
    {
      id: "wd_9200",
      amount: "$12,400.00",
      status: "completed",
      date: "May 03, 2025",
      destination: "Wells Fargo (•••• 4421)",
    },
    {
      id: "wd_9199",
      amount: "$2,100.00",
      status: "processing",
      date: "Apr 28, 2025",
      destination: "PayPal (olivia.m@email.com)",
    },
  ]

  return (
    <div className="space-y-8">
      <div className="flex flex-col gap-4 md:flex-row md:items-center md:justify-between">
        <div>
          <h1 className="text-3xl font-bold tracking-tight">Wallet</h1>
          <p className="text-muted-foreground">Manage your funds, payouts, and withdrawal methods.</p>
        </div>
        <div className="flex items-center gap-2">
          <Button className="gap-2 shadow-sm shadow-primary/20">
            <ArrowUpCircle className="h-4 w-4" /> Withdraw Funds
          </Button>
          <Button variant="outline" className="gap-2 bg-background border-border/40">
            <ArrowDownCircle className="h-4 w-4" /> Add Funds
          </Button>
        </div>
      </div>

      <div className="grid gap-6 md:grid-cols-3">
        {walletStats.map((stat, i) => (
          <Card key={i} className="border-border/40 shadow-sm relative overflow-hidden group">
            <div className="absolute top-0 right-0 p-4 opacity-10 group-hover:opacity-20 transition-opacity">
              <stat.icon className="h-12 w-12" />
            </div>
            <CardHeader className="pb-2">
              <CardTitle className="text-sm font-medium text-muted-foreground uppercase tracking-wider">
                {stat.title}
              </CardTitle>
            </CardHeader>
            <CardContent>
              <div className={`text-3xl font-bold ${stat.color}`}>{stat.value}</div>
              <p className="text-xs text-muted-foreground mt-1">{stat.description}</p>
            </CardContent>
          </Card>
        ))}
      </div>

      <div className="grid gap-6 lg:grid-cols-2">
        <Card className="border-border/40 shadow-sm">
          <CardHeader>
            <CardTitle>Payout Limit</CardTitle>
            <CardDescription>Daily withdrawal limit and verification status.</CardDescription>
          </CardHeader>
          <CardContent className="space-y-6">
            <div className="space-y-2">
              <div className="flex justify-between text-sm">
                <span className="text-muted-foreground">Verification Progress</span>
                <span className="font-medium">85% Complete</span>
              </div>
              <Progress value={85} className="h-2" />
            </div>
            <div className="space-y-4">
              <div className="flex items-center justify-between p-3 rounded-lg bg-muted/30 border border-border/40">
                <div className="flex items-center gap-3">
                  <CreditCard className="h-5 w-5 text-primary" />
                  <div>
                    <div className="text-sm font-medium">Daily Limit</div>
                    <div className="text-xs text-muted-foreground">$10,000.00 / $50,000.00 available</div>
                  </div>
                </div>
                <Button variant="ghost" size="sm" className="h-8 text-primary text-xs hover:bg-primary/5">
                  Increase
                </Button>
              </div>
              <div className="flex items-center justify-between p-3 rounded-lg bg-muted/30 border border-border/40">
                <div className="flex items-center gap-3">
                  <Landmark className="h-5 w-5 text-primary" />
                  <div>
                    <div className="text-sm font-medium">Auto-Payout</div>
                    <div className="text-xs text-muted-foreground">Enabled • Every Monday</div>
                  </div>
                </div>
                <Button variant="ghost" size="sm" className="h-8 text-primary text-xs hover:bg-primary/5">
                  Settings
                </Button>
              </div>
            </div>
          </CardContent>
        </Card>

        <Card className="border-border/40 shadow-sm">
          <CardHeader>
            <CardTitle>Recent Withdrawals</CardTitle>
            <CardDescription>Your latest fund transfers and payout status.</CardDescription>
          </CardHeader>
          <CardContent>
            <div className="space-y-6">
              {withdrawalHistory.map((wd) => (
                <div key={wd.id} className="flex items-center justify-between group">
                  <div className="space-y-1">
                    <div className="flex items-center gap-2">
                      <span className="font-medium">{wd.destination}</span>
                      <span className="text-[10px] font-mono text-muted-foreground bg-muted px-1 rounded">{wd.id}</span>
                    </div>
                    <div className="text-xs text-muted-foreground">{wd.date}</div>
                  </div>
                  <div className="flex items-center gap-4">
                    <div className="text-right">
                      <div className="font-bold">{wd.amount}</div>
                      <div
                        className={`text-[10px] font-bold uppercase ${wd.status === "completed" ? "text-emerald-500" : "text-amber-500"}`}
                      >
                        {wd.status}
                      </div>
                    </div>
                    <Button
                      variant="ghost"
                      size="icon"
                      className="h-8 w-8 opacity-0 group-hover:opacity-100 transition-opacity"
                    >
                      <ExternalLink className="h-4 w-4 text-muted-foreground" />
                    </Button>
                  </div>
                </div>
              ))}
            </div>
            <Button variant="link" className="w-full mt-6 text-xs text-muted-foreground h-auto p-0">
              View all withdrawal history
            </Button>
          </CardContent>
        </Card>
      </div>
    </div>
  )
}
