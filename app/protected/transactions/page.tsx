import { Card, CardContent } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { Download, FileText, ExternalLink, CalendarIcon } from "lucide-react"

export default function TransactionsPage() {
  const transactions = [
    {
      id: "tr_82103",
      type: "Payout",
      amount: "-$4,200.00",
      status: "completed",
      date: "May 10, 2025",
      description: "Weekly Payout to Bank Account (•••• 9012)",
    },
    {
      id: "tr_82102",
      type: "Fee",
      amount: "-$12.50",
      status: "completed",
      date: "May 09, 2025",
      description: "Platform Service Fee (pay_7f2k9a)",
    },
    {
      id: "tr_82101",
      type: "Payment",
      amount: "+$2,400.00",
      status: "completed",
      date: "May 09, 2025",
      description: "Payment received from Acme Corp",
    },
    {
      id: "tr_82100",
      type: "Refund",
      amount: "-$85.00",
      status: "completed",
      date: "May 08, 2025",
      description: "Refund for Transaction pay_1v9m4q",
    },
  ]

  return (
    <div className="space-y-8">
      <div className="flex flex-col gap-4 md:flex-row md:items-center md:justify-between">
        <div>
          <h1 className="text-3xl font-bold tracking-tight">Transactions</h1>
          <p className="text-muted-foreground">Review detailed logs and download invoices for all activity.</p>
        </div>
        <Button variant="outline" size="sm" className="gap-2 bg-background border-border/40">
          <CalendarIcon className="h-4 w-4" /> Select Date Range
        </Button>
      </div>

      <div className="space-y-4">
        {transactions.map((tr) => (
          <Card key={tr.id} className="border-border/40 shadow-sm hover:border-primary/20 transition-all group">
            <CardContent className="p-6">
              <div className="flex flex-col gap-4 md:flex-row md:items-center md:justify-between">
                <div className="flex items-start gap-4">
                  <div
                    className={`mt-1 p-2 rounded-lg ${
                      tr.type === "Payment" ? "bg-emerald-500/10 text-emerald-500" : "bg-muted text-muted-foreground"
                    }`}
                  >
                    <FileText className="h-5 w-5" />
                  </div>
                  <div className="space-y-1">
                    <div className="flex items-center gap-2">
                      <span className="font-bold text-lg">{tr.type}</span>
                      <Badge variant="secondary" className="text-[10px] h-4 uppercase font-bold px-1 bg-muted/50">
                        {tr.id}
                      </Badge>
                    </div>
                    <p className="text-sm text-muted-foreground">{tr.description}</p>
                    <div className="text-xs text-muted-foreground opacity-60">{tr.date}</div>
                  </div>
                </div>
                <div className="flex flex-row md:flex-col items-center md:items-end justify-between md:justify-center gap-2">
                  <div className={`text-xl font-bold ${tr.amount.startsWith("+") ? "text-emerald-500" : ""}`}>
                    {tr.amount}
                  </div>
                  <div className="flex gap-2">
                    <Button variant="ghost" size="sm" className="h-8 gap-1.5 text-xs text-muted-foreground px-2">
                      <Download className="h-3.5 w-3.5" /> Invoice
                    </Button>
                    <Button variant="ghost" size="sm" className="h-8 gap-1.5 text-xs text-muted-foreground px-2">
                      <ExternalLink className="h-3.5 w-3.5" /> Details
                    </Button>
                  </div>
                </div>
              </div>
            </CardContent>
          </Card>
        ))}
      </div>

      <div className="flex justify-center">
        <Button
          variant="outline"
          className="bg-background border-border/40 px-8 text-muted-foreground hover:text-primary"
        >
          Load more transactions
        </Button>
      </div>
    </div>
  )
}
