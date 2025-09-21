'use client';

import {
  ChartContainer,
  ChartTooltip,
  ChartTooltipContent,
} from '@/components/ui/chart';
import {
  PolarAngleAxis,
  PolarGrid,
  Radar,
  RadarChart,
} from 'recharts';

const chartData = [
  { metric: 'Vocabulary', value: 80, fullMark: 100 },
  { metric: 'Grammar', value: 92, fullMark: 100 },
  { metric: 'Listening', value: 75, fullMark: 100 },
  { metric: 'Speaking', value: 85, fullMark: 100 },
  { metric: 'Reading', value: 95, fullMark: 100 },
];

const chartConfig = {
  value: {
    label: 'Value',
  },
  'English A1': {
    label: 'English A1',
    color: 'hsl(var(--chart-1))',
  },
};

export default function SkillsChart() {
  return (
    <ChartContainer
      config={chartConfig}
      className="mx-auto aspect-square max-h-[250px]"
    >
      <RadarChart data={chartData}>
        <ChartTooltip
          cursor={false}
          content={<ChartTooltipContent indicator="line" />}
        />
        <PolarAngleAxis dataKey="metric" />
        <PolarGrid />
        <Radar
          dataKey="value"
          fill="var(--color-English A1)"
          fillOpacity={0.6}
          dot={{
            r: 4,
            fillOpacity: 1,
          }}
        />
      </RadarChart>
    </ChartContainer>
  );
}
