const HeroWidget = () => {
  const progress = 78;
  const radius = 70;
  const circumference = 2 * Math.PI * radius;
  const strokeDashoffset = circumference - (progress / 100) * circumference;

  return (
    <div className="glass-effect rounded-2xl p-8 h-full flex flex-col items-center justify-center">
      <h3 className="text-xl font-semibold mb-6">Welcome back, Aryan</h3>
      
      {/* Circular Progress */}
      <div className="relative mb-6">
        <svg width="180" height="180" className="transform -rotate-90">
          {/* Background circle */}
          <circle
            cx="90"
            cy="90"
            r={radius}
            stroke="hsl(var(--muted))"
            strokeWidth="12"
            fill="none"
          />
          {/* Progress circle */}
          <circle
            cx="90"
            cy="90"
            r={radius}
            stroke="hsl(var(--primary))"
            strokeWidth="12"
            fill="none"
            strokeDasharray={circumference}
            strokeDashoffset={strokeDashoffset}
            strokeLinecap="round"
            className="transition-all duration-1000 glow-effect"
          />
        </svg>
        {/* Center text */}
        <div className="absolute inset-0 flex flex-col items-center justify-center">
          <span className="text-4xl font-bold text-primary">{progress}%</span>
          <span className="text-sm text-muted-foreground mt-1">Placement</span>
          <span className="text-sm text-muted-foreground">Readiness</span>
        </div>
      </div>

      <p className="text-center text-muted-foreground">
        You are in the <span className="text-primary font-semibold">top 10%</span> of your batch
      </p>
    </div>
  );
};

export default HeroWidget;
