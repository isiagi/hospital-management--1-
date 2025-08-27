"use client"

import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"

interface ChartData {
  name: string
  value: number
  color: string
}

interface SimpleBarChartProps {
  data: ChartData[]
  title: string
  description?: string
}

export function SimpleBarChart({ data, title, description }: SimpleBarChartProps) {
  const maxValue = Math.max(...data.map((item) => item.value))

  return (
    <Card>
      <CardHeader>
        <CardTitle className="text-lg">{title}</CardTitle>
        {description && <CardDescription>{description}</CardDescription>}
      </CardHeader>
      <CardContent>
        <div className="space-y-3">
          {data.map((item, index) => (
            <div key={index} className="flex items-center gap-3">
              <div className="w-20 text-sm font-medium text-right">{item.name}</div>
              <div className="flex-1 relative">
                <div className="h-6 bg-gray-100 rounded-full overflow-hidden">
                  <div
                    className="h-full rounded-full transition-all duration-500 ease-out"
                    style={{
                      width: `${(item.value / maxValue) * 100}%`,
                      backgroundColor: item.color,
                    }}
                  />
                </div>
                <div className="absolute right-2 top-0 h-6 flex items-center text-xs font-medium text-gray-700">
                  {item.value}
                </div>
              </div>
            </div>
          ))}
        </div>
      </CardContent>
    </Card>
  )
}

interface SimpleLineChartProps {
  data: { name: string; value: number }[]
  title: string
  description?: string
}

export function SimpleLineChart({ data, title, description }: SimpleLineChartProps) {
  const maxValue = Math.max(...data.map((item) => item.value))
  const minValue = Math.min(...data.map((item) => item.value))
  const range = maxValue - minValue

  return (
    <Card>
      <CardHeader>
        <CardTitle className="text-lg">{title}</CardTitle>
        {description && <CardDescription>{description}</CardDescription>}
      </CardHeader>
      <CardContent>
        <div className="h-48 relative">
          <svg className="w-full h-full" viewBox="0 0 400 200">
            {/* Grid lines */}
            {[0, 1, 2, 3, 4].map((i) => (
              <line key={i} x1="40" y1={40 + i * 32} x2="380" y2={40 + i * 32} stroke="#e5e7eb" strokeWidth="1" />
            ))}

            {/* Y-axis labels */}
            {[0, 1, 2, 3, 4].map((i) => {
              const value = maxValue - (i * range) / 4
              return (
                <text key={i} x="35" y={45 + i * 32} textAnchor="end" className="text-xs fill-gray-500">
                  {Math.round(value)}
                </text>
              )
            })}

            {/* Line chart */}
            <polyline
              fill="none"
              stroke="#0891b2"
              strokeWidth="2"
              points={data
                .map((item, index) => {
                  const x = 40 + index * (340 / (data.length - 1))
                  const y = 40 + ((maxValue - item.value) / range) * 128
                  return `${x},${y}`
                })
                .join(" ")}
            />

            {/* Data points */}
            {data.map((item, index) => {
              const x = 40 + index * (340 / (data.length - 1))
              const y = 40 + ((maxValue - item.value) / range) * 128
              return <circle key={index} cx={x} cy={y} r="4" fill="#0891b2" className="hover:r-6 transition-all" />
            })}

            {/* X-axis labels */}
            {data.map((item, index) => {
              const x = 40 + index * (340 / (data.length - 1))
              return (
                <text key={index} x={x} y="190" textAnchor="middle" className="text-xs fill-gray-500">
                  {item.name}
                </text>
              )
            })}
          </svg>
        </div>
      </CardContent>
    </Card>
  )
}

interface DonutChartProps {
  data: ChartData[]
  title: string
  description?: string
}

export function DonutChart({ data, title, description }: DonutChartProps) {
  const total = data.reduce((sum, item) => sum + item.value, 0)
  let cumulativePercentage = 0

  const radius = 60
  const strokeWidth = 20
  const normalizedRadius = radius - strokeWidth * 2
  const circumference = normalizedRadius * 2 * Math.PI

  return (
    <Card>
      <CardHeader>
        <CardTitle className="text-lg">{title}</CardTitle>
        {description && <CardDescription>{description}</CardDescription>}
      </CardHeader>
      <CardContent>
        <div className="flex items-center justify-between">
          <div className="relative">
            <svg height={radius * 2} width={radius * 2} className="transform -rotate-90">
              <circle
                stroke="#e5e7eb"
                fill="transparent"
                strokeWidth={strokeWidth}
                r={normalizedRadius}
                cx={radius}
                cy={radius}
              />
              {data.map((item, index) => {
                const percentage = (item.value / total) * 100
                const strokeDasharray = `${(percentage / 100) * circumference} ${circumference}`
                const strokeDashoffset = (-cumulativePercentage * circumference) / 100
                cumulativePercentage += percentage

                return (
                  <circle
                    key={index}
                    stroke={item.color}
                    fill="transparent"
                    strokeWidth={strokeWidth}
                    strokeDasharray={strokeDasharray}
                    strokeDashoffset={strokeDashoffset}
                    r={normalizedRadius}
                    cx={radius}
                    cy={radius}
                    className="transition-all duration-300"
                  />
                )
              })}
            </svg>
            <div className="absolute inset-0 flex items-center justify-center">
              <div className="text-center">
                <div className="text-2xl font-bold">{total}</div>
                <div className="text-xs text-gray-500">Total</div>
              </div>
            </div>
          </div>
          <div className="space-y-2">
            {data.map((item, index) => (
              <div key={index} className="flex items-center gap-2">
                <div className="w-3 h-3 rounded-full" style={{ backgroundColor: item.color }} />
                <span className="text-sm">{item.name}</span>
                <span className="text-sm font-medium ml-auto">{item.value}</span>
              </div>
            ))}
          </div>
        </div>
      </CardContent>
    </Card>
  )
}
