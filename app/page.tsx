import { ChartAreaDefault } from "@/components/sales-area"
import { ChartPieSimple } from "@/components/sales-pie"
import { ChartRadarDots } from "@/components/sales-radar"

export default function HomePage() {
  return (
    <div className="space-y-6">

      <h1 className="text-2xl font-bold">
        Sales Overview
      </h1>

      <div className="grid gap-6 md:grid-cols-2">
        <ChartAreaDefault />
        <ChartPieSimple />
      </div>

      <div className="max-w-md">
        <ChartRadarDots />
      </div>

    </div>
  )
}
