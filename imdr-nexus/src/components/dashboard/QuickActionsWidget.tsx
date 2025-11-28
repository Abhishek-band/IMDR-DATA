import { FileText, Lightbulb, BookOpen } from "lucide-react";

const actions = [
  { icon: FileText, label: "Resume Scan", color: "bg-blue-500/20 text-blue-500" },
  { icon: Lightbulb, label: "Generate Case Study", color: "bg-green-500/20 text-green-500" },
  { icon: BookOpen, label: "Summarize Notes", color: "bg-purple-500/20 text-purple-500" },
];

const QuickActionsWidget = () => {
  return (
    <div className="grid grid-cols-3 gap-4">
      {actions.map((action) => (
        <button
          key={action.label}
          className="glass-effect rounded-xl p-6 hover:bg-muted/30 transition-all group"
        >
          <div className={`w-12 h-12 rounded-lg ${action.color} flex items-center justify-center mb-3 mx-auto group-hover:scale-110 transition-transform`}>
            <action.icon className="w-6 h-6" />
          </div>
          <p className="text-sm text-center text-muted-foreground group-hover:text-foreground transition-colors">
            {action.label}
          </p>
        </button>
      ))}
    </div>
  );
};

export default QuickActionsWidget;
