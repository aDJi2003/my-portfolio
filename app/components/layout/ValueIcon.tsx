import { Brain, Eye, Zap, Cpu } from "lucide-react";

export const ValueIcon = ({ type }: { type: string }) => {
  switch (type) {
    case "brain": return <Brain size={28} />;
    case "eye": return <Eye size={28} />;
    case "zap": return <Zap size={28} />;
    default: return <Cpu size={28} />;
  }
};