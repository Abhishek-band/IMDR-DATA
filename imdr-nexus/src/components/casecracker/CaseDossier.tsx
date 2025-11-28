import { motion } from "framer-motion";
import { ScrollArea } from "@/components/ui/scroll-area";
import { FileText } from "lucide-react";
import marketGrowthChart from "@/assets/market-growth-chart.png";

export const CaseDossier = () => {
  return (
    <motion.div
      initial={{ opacity: 0, x: -50 }}
      animate={{ opacity: 1, x: 0 }}
      transition={{ duration: 0.5 }}
      className="h-full bg-card border-r border-border"
    >
      <div className="p-6 border-b border-border">
        <div className="flex items-center gap-2 mb-2">
          <FileText className="w-5 h-5 text-primary" />
          <h2 className="text-xl font-semibold text-foreground">Case Dossier</h2>
        </div>
        <p className="text-sm text-muted-foreground">Review the information carefully</p>
      </div>

      <ScrollArea className="h-[calc(100vh-12rem)]">
        <div className="p-6 space-y-6">
          {/* Problem Statement */}
          <section className="space-y-3">
            <h3 className="text-lg font-semibold text-foreground border-l-4 border-primary pl-3">
              Problem Statement
            </h3>
            <div className="prose prose-invert max-w-none">
              <p className="text-foreground leading-relaxed">
                Zomato, a leading food delivery platform in India, is considering expansion 
                into the Tier-3 city cloud kitchen market. The company has successfully 
                established operations in metros and Tier-1 cities but faces unique challenges 
                in smaller markets.
              </p>
              <p className="text-foreground leading-relaxed mt-4">
                Your task is to analyze the feasibility of this expansion, considering market 
                dynamics, operational challenges, competitive landscape, and financial viability. 
                The management team needs a comprehensive strategy recommendation within the next 
                4 weeks.
              </p>
            </div>
          </section>

          {/* Key Facts */}
          <section className="space-y-3">
            <h3 className="text-lg font-semibold text-foreground border-l-4 border-primary pl-3">
              Key Facts
            </h3>
            <ul className="space-y-2 text-foreground">
              <li className="flex items-start gap-2">
                <span className="text-primary mt-1">•</span>
                <span>Current market share in Tier-1 cities: 45%</span>
              </li>
              <li className="flex items-start gap-2">
                <span className="text-primary mt-1">•</span>
                <span>Target: 50+ Tier-3 cities over next 18 months</span>
              </li>
              <li className="flex items-start gap-2">
                <span className="text-primary mt-1">•</span>
                <span>Average order value in Tier-1: ₹350, Expected Tier-3: ₹180</span>
              </li>
              <li className="flex items-start gap-2">
                <span className="text-primary mt-1">•</span>
                <span>Cloud kitchen setup cost: ₹8-12 lakhs per location</span>
              </li>
            </ul>
          </section>

          {/* Market Growth Chart */}
          <section className="space-y-3">
            <h3 className="text-lg font-semibold text-foreground border-l-4 border-primary pl-3">
              Market Growth Analysis
            </h3>
            <div className="bg-muted/30 rounded-lg p-4">
              <img
                src={marketGrowthChart}
                alt="Market growth trends showing increasing adoption in Tier-3 cities"
                className="w-full rounded"
              />
              <p className="text-xs text-muted-foreground mt-2 text-center">
                Food delivery market growth in Tier-3 cities (2020-2024)
              </p>
            </div>
          </section>

          {/* Additional Context */}
          <section className="space-y-3">
            <h3 className="text-lg font-semibold text-foreground border-l-4 border-primary pl-3">
              Constraints & Considerations
            </h3>
            <div className="bg-muted/20 rounded-lg p-4 space-y-2 text-sm text-foreground">
              <p>• Limited internet penetration and digital literacy in target markets</p>
              <p>• Strong local restaurant ecosystems with existing customer relationships</p>
              <p>• Regulatory challenges vary significantly across states</p>
              <p>• Supply chain complexities for maintaining food quality standards</p>
            </div>
          </section>
        </div>
      </ScrollArea>
    </motion.div>
  );
};
