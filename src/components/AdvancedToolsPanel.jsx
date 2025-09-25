import React from 'react';
import { motion } from 'framer-motion';
import { Button } from '@/components/ui/button';
import { toast } from '@/components/ui/use-toast';
import {
  MousePointer,
  Scissors,
  Paintbrush,
  Type,
  Move,
  Crop,
  Droplet,
  Wand2,
  PenTool,
  GitBranch,
  Palette
} from 'lucide-react';

const AdvancedToolsPanel = () => {
  const showNotImplementedToast = () => {
    toast({
      title: "🚧 This feature isn't implemented yet—but don't worry! You can request it in your next prompt! 🚀"
    });
  };

  const toolSections = [
    {
      title: 'Selection Tools',
      tools: [
        { icon: MousePointer, name: 'AI Subject' },
        { icon: Scissors, name: 'Refine Edge' },
        { icon: Palette, name: 'Color Range' },
      ],
    },
    {
      title: 'Retouch & Manipulation',
      tools: [
        { icon: Wand2, name: 'Liquify' },
        { icon: Paintbrush, name: 'Pattern Brush' },
        { icon: GitBranch, name: 'Perspective' },
      ],
    },
    {
      title: 'Vector & Text',
      tools: [
        { icon: PenTool, name: 'Vector Shapes' },
        { icon: Type, name: 'Advanced Text' },
        { icon: Crop, name: 'Crop Tool' },
      ],
    },
  ];

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: -20 }}
      className="space-y-6"
    >
      <div className="flex items-center space-x-2">
        <Droplet className="w-5 h-5 text-purple-400" />
        <h3 className="text-lg font-semibold text-white">Advanced Tools</h3>
      </div>

      {toolSections.map((section, index) => (
        <div key={index} className="space-y-3 pt-4 border-t border-white/10">
          <h4 className="text-sm font-medium text-white/80">{section.title}</h4>
          <div className="grid grid-cols-2 gap-2">
            {section.tools.map((tool) => (
              <Button
                key={tool.name}
                variant="outline"
                onClick={showNotImplementedToast}
                className="bg-white/5 border-white/20 hover:bg-white/10 text-xs justify-start space-x-2"
              >
                <tool.icon className="w-3 h-3 text-pink-400" />
                <span>{tool.name}</span>
              </Button>
            ))}
          </div>
        </div>
      ))}
    </motion.div>
  );
};

export default AdvancedToolsPanel;