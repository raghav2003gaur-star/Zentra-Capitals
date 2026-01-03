import { Suspense } from "react"
import { createClient } from "@/lib/supabase/server"
import { Card, CardContent, CardHeader } from "@/components/ui/card"
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table"
import { Input } from "@/components/ui/input"
import { Button } from "@/components/ui/button"
import { Search, Filter, Download, MoreHorizontal, CheckCircle2, Clock, XCircle } from "lucide-react"
import { Badge } from "@/components/ui/badge"

export default async function PaymentsPage() {
  return (
    <Suspense fallback={null}>
      <PaymentsContent />
    </Suspense>
  )
}

async function PaymentsContent() {
  const supabase = await createClient()

  // In a real app, we would fetch this from Supabase
  // const { data: payments } = await supabase.from('payments').select('*').order('created_at', { ascending: false })

  const payments = [
    {
      id: "pay_7f2k9a",
      amount: "$2,400.00",
      status: "success",
      method: "Visa •••• 4242",
      date: "May 12, 2025",
      time: "10:30 AM",
      customer: "Acme Corp",
    },
    {
      id: "pay_3m8x1v",
      amount: "$150.00",
      status: "pending",
      method: "Mastercard •••• 5555",
      date: "May 11, 2025",
      time: "02:15 PM",
      customer: "Global Tech",
    },
    {
      id: "pay_9p4n6q",
      amount: "$1,200.00",
      status: "failed",
      method: "Bank Transfer",
      date: "May 10, 2025",
      time: "09:45 AM",
      customer: "Design Studio",
    },
    {
      id: "pay_5r8w2t",
      amount: "$850.00",
      status: "success",
      method: "Apple Pay",
      date: "May 09, 2025",
      time: "11:20 AM",
      customer: "Urban Market",
    },
    {
      id: "pay_2b9k4m",
      amount: "$3,100.00",
      status: "success",
      method: "Visa •••• 1234",
      date: "May 08, 2025",
      time: "04:50 PM",
      customer: "Cloud Solutions",
    },
  ]

  const getStatusBadge = (status: string) => {
    switch (status) {
      case "success":
        return (
          <Badge variant="outline" className="bg-emerald-500/10 text-emerald-500 border-emerald-500/20 gap-1 px-2">
            <CheckCircle2 className="h-3 w-3" /> Success
          </Badge>
        )
      case "pending":
        return (
          <Badge variant="outline" className="bg-amber-500/10 text-amber-500 border-amber-500/20 gap-1 px-2">
            <Clock className="h-3 w-3" /> Pending
          </Badge>
        )
      case "failed":
        return (
          <Badge variant="outline" className="bg-rose-500/10 text-rose-500 border-rose-500/20 gap-1 px-2">
            <XCircle className="h-3 w-3" /> Failed
          </Badge>
        )
      default:
        return <Badge variant="secondary">{status}</Badge>
    }
  }

  return (
    <div className="space-y-8">
      <div className="flex flex-col gap-4 md:flex-row md:items-center md:justify-between">
        <div>
          <h1 className="text-3xl font-bold tracking-tight">Payments</h1>
          <p className="text-muted-foreground">Manage and track all customer payments.</p>
        </div>
        <div className="flex items-center gap-2">
          <Button variant="outline" size="sm" className="gap-2 bg-background border-border/40">
            <Filter className="h-4 w-4" /> Filter
          </Button>
          <Button variant="outline" size="sm" className="gap-2 bg-background border-border/40">
            <Download className="h-4 w-4" /> Export CSV
          </Button>
        </div>
      </div>

      <Card className="border-border/40 shadow-sm overflow-hidden">
        <CardHeader className="p-4 bg-muted/20 border-b border-border/40 flex flex-row items-center justify-between">
          <div className="relative w-full max-w-sm">
            <Search className="absolute left-2.5 top-2.5 h-4 w-4 text-muted-foreground" />
            <Input type="search" placeholder="Search by ID or customer..." className="bg-background pl-8 h-9" />
          </div>
          <div className="text-sm text-muted-foreground font-medium">Showing 5 of 124 payments</div>
        </CardHeader>
        <CardContent className="p-0">
          <Table>
            <TableHeader className="bg-muted/30">
              <TableRow className="hover:bg-transparent border-border/40">
                <TableHead className="w-[150px]">Transaction ID</TableHead>
                <TableHead>Customer</TableHead>
                <TableHead>Amount</TableHead>
                <TableHead>Status</TableHead>
                <TableHead>Payment Method</TableHead>
                <TableHead>Date & Time</TableHead>
                <TableHead className="text-right">Actions</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {payments.map((payment) => (
                <TableRow key={payment.id} className="border-border/40 hover:bg-muted/10 transition-colors">
                  <TableCell className="font-mono text-xs text-muted-foreground">{payment.id}</TableCell>
                  <TableCell className="font-medium">{payment.customer}</TableCell>
                  <TableCell className="font-semibold">{payment.amount}</TableCell>
                  <TableCell>{getStatusBadge(payment.status)}</TableCell>
                  <TableCell className="text-muted-foreground">{payment.method}</TableCell>
                  <TableCell className="text-muted-foreground">
                    <div className="text-sm">{payment.date}</div>
                    <div className="text-xs opacity-70">{payment.time}</div>
                  </TableCell>
                  <TableCell className="text-right">
                    <Button variant="ghost" size="icon" className="h-8 w-8 text-muted-foreground">
                      <MoreHorizontal className="h-4 w-4" />
                    </Button>
                  </TableCell>
                </TableRow>
              ))}
            </TableBody>
          </Table>
        </CardContent>
      </Card>

      <div className="flex items-center justify-between">
        <Button variant="outline" size="sm" disabled className="bg-background border-border/40">
          Previous
        </Button>
        <div className="flex items-center gap-2">
          <Button variant="outline" size="sm" className="bg-primary text-primary-foreground border-primary h-8 w-8 p-0">
            1
          </Button>
          <Button variant="ghost" size="sm" className="h-8 w-8 p-0">
            2
          </Button>
          <Button variant="ghost" size="sm" className="h-8 w-8 p-0">
            3
          </Button>
        </div>
        <Button variant="outline" size="sm" className="bg-background border-border/40">
          Next
        </Button>
      </div>
    </div>
  )
}
