'use client';
import { useRef } from 'react';
import {
  Radar,
  RadarChart,
  PolarGrid,
  PolarAngleAxis,
  ResponsiveContainer,
  Tooltip,
} from 'recharts';
import { useOnScreen } from '@/hooks/use-on-screen';
import { cn } from '@/lib/utils';
import { SKILLS } from '@/lib/data';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';

export default function Skills() {
  const ref = useRef<HTMLDivElement>(null);
  const isVisible = useOnScreen(ref);

  return (
    <section id="skills" className="py-24 sm:py-32">
      <div
        ref={ref}
        className={cn(
          'section-container transition-all duration-700 ease-in-out',
          isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'
        )}
      >
        <div className="text-center mb-16">
          <h2 className="text-3xl sm:text-4xl font-headline font-bold">
            <span className="text-accent glow-sm">02.</span> Skills Matrix
          </h2>
          <p className="max-w-2xl mx-auto text-muted-foreground mt-4">
            My technical capabilities visualized in a holographic matrix.
          </p>
        </div>
        
        <Card className="bg-card/50 backdrop-blur-sm border-border/50">
            <CardContent className="p-4 sm:p-6">
                 <ResponsiveContainer width="100%" height={400}>
                  <RadarChart cx="50%" cy="50%" outerRadius="80%" data={SKILLS}>
                    <defs>
                        <radialGradient id="skill-gradient">
                            <stop offset="5%" stopColor="hsl(var(--primary))" stopOpacity={0.3}/>
                            <stop offset="95%" stopColor="hsl(var(--primary))" stopOpacity={0}/>
                        </radialGradient>
                    </defs>
                    <PolarGrid stroke="hsl(var(--border) / 0.5)" />
                    <PolarAngleAxis
                      dataKey="subject"
                      tick={{ fill: 'hsl(var(--muted-foreground))', fontSize: 14 }}
                      className="font-headline"
                    />
                    <Radar
                      name="Proficiency"
                      dataKey="A"
                      stroke="hsl(var(--accent))"
                      fill="hsl(var(--accent))"
                      fillOpacity={0.2}
                    />
                    <Radar
                      name="Framework"
                      dataKey="B"
                      stroke="hsl(var(--primary))"
                      fill="url(#skill-gradient)"
                      fillOpacity={0.6}
                    />
                    <Tooltip
                        contentStyle={{
                            background: 'hsl(var(--background) / 0.8)',
                            borderColor: 'hsl(var(--border))',
                            borderRadius: 'var(--radius)',
                            backdropFilter: 'blur(4px)',
                            color: 'hsl(var(--foreground))'
                        }}
                        cursor={{ stroke: 'hsl(var(--accent))', strokeWidth: 1, strokeDasharray: '3 3' }}
                    />
                  </RadarChart>
                </ResponsiveContainer>
            </CardContent>
        </Card>
      </div>
    </section>
  );
}
