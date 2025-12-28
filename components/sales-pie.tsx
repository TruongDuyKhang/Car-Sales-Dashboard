"use client"

import { TrendingUp } from "lucide-react"
import { Cell, Pie, PieChart } from "recharts"
import { carSales } from "@/data/car-sales";

import {
  Card,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from "@/components/ui/card"
import {
  ChartContainer,
  ChartTooltip,
  ChartTooltipContent,
  type ChartConfig,
} from "@/components/ui/chart"

export const description = "A simple pie chart"

const brandRevenueMap: Record<string, number> = {}

carSales.forEach((sale) => {
  const revenue = sale.price * sale.quantity
  brandRevenueMap[sale.brand] =
    (brandRevenueMap[sale.brand] || 0) + revenue
})

const chartData = Object.entries(brandRevenueMap).map(
  ([brand, revenue]) => ({
    brand,
    revenue,
  })
)

const chartConfig = {
  revenue: {
    label: "Revenue",
  },
  Toyota: {
    label: "Toyota",
    color: "var(--chart-1)",
  },
  BMW: {
    label: "BMW",
    color: "var(--chart-2)",
  },
  Mercedes: {
    label: "Mercedes",
    color: "var(--chart-3)",
  },
  Ford: {
    label: "Ford",
    color: "var(--chart-4)",
  },
} satisfies ChartConfig


export function ChartPieSimple() {
  return (
    <Card className="flex flex-col">
      <CardHeader className="items-center pb-0">
        <CardTitle>Pie Chart</CardTitle>
        <CardDescription>January - December</CardDescription>
      </CardHeader>
      <CardContent className="flex-1 pb-0">
        <ChartContainer
          config={chartConfig}
          className="mx-auto aspect-square max-h-[250px]"
        >
          <PieChart>
            <ChartTooltip
              cursor={false}
              content={<ChartTooltipContent hideLabel />}
            />
            <Pie data={chartData} dataKey="revenue" nameKey="brand">
              {chartData.map((entry) => (
                <Cell
                  key={entry.brand}
                  fill={`var(--color-${entry.brand})`}
                />
              ))}
            </Pie>
          </PieChart>
        </ChartContainer>
      </CardContent>
      <CardFooter className="flex-col gap-2 text-sm">
        <div className="flex items-center gap-2 leading-none font-medium">
          Revenue overview <TrendingUp className="h-4 w-4" />
        </div>
        <div className="text-muted-foreground leading-none">
          Showing total revenue for a year
        </div>
      </CardFooter>
    </Card>
  )
}
