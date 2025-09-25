import React from 'react';
import { motion } from 'framer-motion';
import { Button } from '@/components/ui/button';
import { Slider } from '@/components/ui/slider';
import { toast } from '@/components/ui/use-toast';
import { 
  Sun, 
  Contrast, 
  Palette, 
  Droplets, 
  Zap, 
  RotateCw,
  RefreshCw,
  Spline,
  BarChart
} from 'lucide-react';

const FilterPanel = ({ filters, setFilters, disabled }) => {
  const handleFilterChange = (filterName, value) => {
    setFilters(prev => ({ ...prev, [filterName]: value[0] }));
  };

  const resetFilters = () => {
    setFilters({
      brightness: 100,
      contrast: 100,
      saturation: 100,
      blur: 0,
      sepia: 0,
      hue: 0
    });
    toast({ title: "🔄 Filters reset!" });
  };

  const filterControls = [
    { name: 'brightness', label: 'Brightness', icon: Sun, min: 0, max: 200, step: 1, value: filters.brightness },
    { name: 'contrast', label: 'Contrast', icon: Contrast, min: 0, max: 200, step: 1, value: filters.contrast },
    { name: 'saturation', label: 'Saturation', icon: Palette, min: 0, max: 200, step: 1, value: filters.saturation },
    { name: 'blur', label: 'Blur', icon: Droplets, min: 0, max: 10, step: 0.1, value: filters.blur },
    { name: 'sepia', label: 'Sepia', icon: Zap, min: 0, max: 100, step: 1, value: filters.sepia },
    { name: 'hue', label: 'Hue Rotate', icon: RotateCw, min: 0, max: 360, step: 1, value: filters.hue }
  ];
  
  const showNotImplementedToast = () => {
    toast({
      title: "🚧 This feature isn't implemented yet—but don't worry! You can request it in your next prompt! 🚀"
    });
  };

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: -20 }}
      className={`space-y-6 ${disabled ? 'opacity-50 pointer-events-none' : ''}`}
    >
      <div className="flex items-center justify-between">
        <h3 className="text-lg font-semibold text-white">Adjustments</h3>
        <Button variant="outline" size="sm" onClick={resetFilters} className="bg-white/10 border-white/20 hover:bg-white/20"><RefreshCw className="w-4 h-4" /></Button>
      </div>

      <div className="space-y-3 pt-4 border-t border-white/10">
        <h4 className="text-sm font-medium text-white/80">Advanced Adjustments</h4>
        <div className="grid grid-cols-2 gap-2">
          <Button variant="outline" onClick={showNotImplementedToast} className="bg-white/5 border-white/20 hover:bg-white/10 text-xs justify-start space-x-2"><Spline className="w-3 h-3 text-purple-400"/><span>Curves</span></Button>
          <Button variant="outline" onClick={showNotImplementedToast} className="bg-white/5 border-white/20 hover:bg-white/10 text-xs justify-start space-x-2"><BarChart className="w-3 h-3 text-purple-400"/><span>Levels</span></Button>
        </div>
      </div>

      <div className="space-y-4 pt-4 border-t border-white/10">
        <h4 className="text-sm font-medium text-white/80">Manual Adjustments</h4>
        {filterControls.map((control) => (
          <motion.div key={control.name} initial={{ opacity: 0, x: -20 }} animate={{ opacity: 1, x: 0 }} className="space-y-2">
            <div className="flex items-center justify-between">
              <div className="flex items-center space-x-2">
                <control.icon className="w-4 h-4 text-purple-400" />
                <label className="text-sm font-medium text-white">{control.label}</label>
              </div>
              <span className="text-xs text-white/60 bg-white/10 px-2 py-1 rounded">{control.value}</span>
            </div>
            <Slider value={[control.value]} onValueChange={(value) => handleFilterChange(control.name, value)} min={control.min} max={control.max} step={control.step} className="w-full" />
          </motion.div>
        ))}
      </div>
    </motion.div>
  );
};

export default FilterPanel;