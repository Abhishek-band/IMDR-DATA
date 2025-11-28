import { Card } from "@/components/ui/card";
import { PieChart, Pie, Cell, ResponsiveContainer } from "recharts";

interface ATSScoreometerProps {
  score: number;
}

export const ATSScoreometer = ({ score }: ATSScoreometerProps) => {
  const getCompatibilityLevel = (score: number) => {
    if (score >= 80) return { label: "Excellent", color: "text-success" };
    if (score >= 60) return { label: "Moderate", color: "text-warning" };
    return { label: "Needs Improvement", color: "text-destructive" };
  };

  const compatibility = getCompatibilityLevel(score);
  
  // Data for gauge chart (semi-circle)
  const data = [
    { value: score },
    { value: 100 - score },
  ];

  const getScoreColor = (score: number) => {
    if (score >= 80) return "hsl(var(--gauge-high))";
    if (score >= 60) return "hsl(var(--gauge-medium))";
    return "hsl(var(--gauge-low))";
  };

  return (
    <Card className="p-6 bg-card border-border">
      <div className="flex flex-col items-center">
        <h2 className="text-xl font-semibold mb-4 text-foreground">ATS Compatibility Score</h2>
        
        <div className="relative w-64 h-32">
          <ResponsiveContainer width="100%" height="100%">
            <PieChart>
              <Pie
                data={data}
                cx="50%"
                cy="100%"
                startAngle={180}
                endAngle={0}
                innerRadius={60}
                outerRadius={80}
                dataKey="value"
                stroke="none"
              >
                <Cell fill={getScoreColor(score)} />
                <Cell fill="hsl(var(--muted))" />
              </Pie>
            </PieChart>
          </ResponsiveContainer>
          
          <div className="absolute inset-0 flex flex-col items-center justify-end pb-4">
            <div className="text-5xl font-bold text-foreground">{score}</div>
            <div className="text-sm text-muted-foreground">/100</div>
          </div>
        </div>
        
        <div className={`mt-4 text-lg font-medium ${compatibility.color}`}>
          ATS Compatibility: {compatibility.label}
        </div>
        
        <p className="text-sm text-muted-foreground mt-2 text-center max-w-md">
          Your resume is optimized for Applicant Tracking Systems. Keep improving to reach excellent status!
        </p>
      </div>
    </Card>
  );
};
