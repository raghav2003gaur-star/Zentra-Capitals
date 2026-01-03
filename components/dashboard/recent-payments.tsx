import { Avatar, AvatarFallback } from "@/components/ui/avatar"

const payments = [
  {
    name: "Olivia Martin",
    email: "olivia.martin@email.com",
    amount: "+$1,999.00",
    status: "success",
    initials: "OM",
  },
  {
    name: "Jackson Lee",
    email: "jackson.lee@email.com",
    amount: "+$39.00",
    status: "success",
    initials: "JL",
  },
  {
    name: "Isabella Nguyen",
    email: "isabella.nguyen@email.com",
    amount: "+$299.00",
    status: "pending",
    initials: "IN",
  },
  {
    name: "William Kim",
    email: "will@email.com",
    amount: "+$99.00",
    status: "failed",
    initials: "WK",
  },
  {
    name: "Sofia Davis",
    email: "sofia.davis@email.com",
    amount: "+$39.00",
    status: "success",
    initials: "SD",
  },
]

export function RecentPayments() {
  return (
    <div className="space-y-8">
      {payments.map((payment, i) => (
        <div key={i} className="flex items-center">
          <Avatar className="h-9 w-9">
            <AvatarFallback>{payment.initials}</AvatarFallback>
          </Avatar>
          <div className="ml-4 space-y-1">
            <p className="text-sm font-medium leading-none">{payment.name}</p>
            <p className="text-sm text-muted-foreground">{payment.email}</p>
          </div>
          <div className="ml-auto font-medium">
            <div className="text-right">{payment.amount}</div>
            <div
              className={`text-[10px] text-right font-bold uppercase ${
                payment.status === "success"
                  ? "text-emerald-500"
                  : payment.status === "pending"
                    ? "text-amber-500"
                    : "text-rose-500"
              }`}
            >
              {payment.status}
            </div>
          </div>
        </div>
      ))}
    </div>
  )
}
