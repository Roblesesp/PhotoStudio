import React, { useState, useRef } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Button } from '@/components/ui/button';
import { Slider } from '@/components/ui/slider';
import { toast } from '@/components/ui/use-toast';
import { HexColorPicker } from 'react-colorful';
import { 
  Plus, Eye, EyeOff, Trash2, Copy, Layers, Type, Image as ImageIcon, ChevronDown
} from 'lucide-react';

const LayerPanel = ({ layers, setLayers, selectedLayerId, setSelectedLayerId, canvasRef }) => {
  const imageInputRef = useRef(null);
  const [showColorPicker, setShowColorPicker] = useState(false);

  const updateLayer = (id, updates) => {
    const newLayers = layers.map(l => l.id === id ? { ...l, ...updates } : l);
    setLayers(newLayers);
  };

  const addLayer = (type) => {
    let newLayer;
    if (type === 'image') {
      imageInputRef.current.click();
      return;
    } else if (type === 'text') {
      newLayer = {
        id: Date.now(),
        type: 'text',
        text: 'New Text',
        fontFamily: 'Roboto',
        fontSize: 50,
        color: '#ffffff',
        x: 50, y: 100,
        visible: true, opacity: 100, blendMode: 'source-over', name: `Text ${layers.filter(l => l.type === 'text').length + 1}`
      };
    }
    const newLayers = [...layers, newLayer];
    setLayers(newLayers);
    setSelectedLayerId(newLayer.id);
    toast({ title: `✨ New ${type} layer added!` });
  };

  const handleImageLayerUpload = (event) => {
    const file = event.target.files[0];
    if (file) {
      const reader = new FileReader();
      reader.onload = (e) => {
        const img = new Image();
        img.crossOrigin = 'anonymous';
        img.onload = () => {
          const newLayer = {
            id: Date.now(),
            type: 'image',
            src: e.target.result,
            x: 0, y: 0,
            width: img.width / 2, height: img.height / 2,
            visible: true, opacity: 100, blendMode: 'source-over', name: `Image ${layers.filter(l => l.type === 'image' && !l.isBase).length + 1}`
          };
          const newLayers = [...layers, newLayer];
          setLayers(newLayers);
          setSelectedLayerId(newLayer.id);
          toast({ title: "✨ New image layer added!" });
        };
        img.src = e.target.result;
      };
      reader.readAsDataURL(file);
    }
    event.target.value = null;
  };

  const deleteLayer = (id) => {
    const newLayers = layers.filter(l => l.id !== id);
    setLayers(newLayers);
    if (selectedLayerId === id) {
      setSelectedLayerId(layers.find(l => l.isBase)?.id || null);
    }
    toast({ title: "🗑️ Layer deleted" });
  };

  const duplicateLayer = (id) => {
    const layerToDuplicate = layers.find(l => l.id === id);
    if (layerToDuplicate) {
      const newLayer = { ...layerToDuplicate, id: Date.now(), name: `${layerToDuplicate.name} Copy`, x: layerToDuplicate.x + 20, y: layerToDuplicate.y + 20 };
      const newLayers = [...layers, newLayer];
      setLayers(newLayers);
      setSelectedLayerId(newLayer.id);
      toast({ title: "📋 Layer duplicated!" });
    }
  };

  const selectedLayer = layers.find(l => l.id === selectedLayerId);
  const blendModes = ['source-over', 'multiply', 'screen', 'overlay', 'darken', 'lighten', 'color-dodge', 'color-burn', 'hard-light', 'soft-light'];
  const fontFamilies = ['Roboto', 'Lobster', 'Pacifico', 'Source Code Pro'];

  return (
    <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -20 }} className="space-y-4">
      <div className="flex items-center justify-between">
        <h3 className="text-lg font-semibold text-white">Layers</h3>
        <div className="flex space-x-2">
          <Button variant="outline" size="sm" onClick={() => addLayer('text')} className="bg-white/10 border-white/20 hover:bg-white/20"><Type className="w-4 h-4" /></Button>
          <Button variant="outline" size="sm" onClick={() => addLayer('image')} className="bg-white/10 border-white/20 hover:bg-white/20"><ImageIcon className="w-4 h-4" /></Button>
        </div>
      </div>

      <div className="space-y-2 max-h-[calc(100vh-450px)] overflow-y-auto pr-2">
        {layers.length === 0 ? (
          <div className="text-center py-8 text-white/60"><Layers className="w-16 h-16 mx-auto mb-4 text-white/20" /><p className="text-sm">No layers yet</p></div>
        ) : (
          [...layers].reverse().map((layer) => (
            <motion.div
              key={layer.id}
              layout
              initial={{ opacity: 0, y: -10 }} animate={{ opacity: 1, y: 0 }}
              className={`p-2 rounded-lg border transition-all cursor-pointer ${selectedLayerId === layer.id ? 'bg-purple-500/20 border-purple-400/50' : 'bg-white/5 border-white/10 hover:bg-white/10'}`}
              onClick={() => setSelectedLayerId(layer.id)}
            >
              <div className="flex items-center justify-between">
                <div className="flex items-center space-x-2 overflow-hidden">
                  {layer.type === 'image' ? <ImageIcon className="w-4 h-4 text-purple-400 flex-shrink-0" /> : <Type className="w-4 h-4 text-pink-400 flex-shrink-0" />}
                  <span className="text-sm font-medium text-white truncate">{layer.name}</span>
                </div>
                <div className="flex items-center space-x-1 flex-shrink-0">
                  {!layer.isBase && <Button variant="ghost" size="sm" onClick={(e) => { e.stopPropagation(); duplicateLayer(layer.id); }} className="w-6 h-6 p-0 hover:bg-white/20"><Copy className="w-3 h-3" /></Button>}
                  <Button variant="ghost" size="sm" onClick={(e) => { e.stopPropagation(); updateLayer(layer.id, { visible: !layer.visible }); }} className="w-6 h-6 p-0 hover:bg-white/20">{layer.visible ? <Eye className="w-3 h-3" /> : <EyeOff className="w-3 h-3 text-white/40" />}</Button>
                  {!layer.isBase && <Button variant="ghost" size="sm" onClick={(e) => { e.stopPropagation(); deleteLayer(layer.id); }} className="w-6 h-6 p-0 hover:bg-red-500/20 text-red-400"><Trash2 className="w-3 h-3" /></Button>}
                </div>
              </div>
            </motion.div>
          ))
        )}
      </div>

      {selectedLayer && (
        <AnimatePresence>
          <motion.div initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: 10 }} className="space-y-4 pt-4 border-t border-white/10">
            <h4 className="text-sm font-semibold text-white truncate">Editing: {selectedLayer.name}</h4>
            
            {!selectedLayer.isBase && (
              <>
                <div className="space-y-2">
                  <label className="text-xs text-white/80">Position (X, Y)</label>
                  <div className="grid grid-cols-2 gap-2">
                    <Slider value={[selectedLayer.x]} onValueChange={([v]) => updateLayer(selectedLayer.id, { x: v })} min={-200} max={canvasRef.current?.width || 800} step={1} />
                    <Slider value={[selectedLayer.y]} onValueChange={([v]) => updateLayer(selectedLayer.id, { y: v })} min={-200} max={canvasRef.current?.height || 600} step={1} />
                  </div>
                </div>
                {selectedLayer.type === 'image' && (
                  <div className="space-y-2">
                    <label className="text-xs text-white/80">Size (Width, Height)</label>
                    <div className="grid grid-cols-2 gap-2">
                      <Slider value={[selectedLayer.width]} onValueChange={([v]) => updateLayer(selectedLayer.id, { width: v })} min={10} max={(canvasRef.current?.width || 800) * 2} step={1} />
                      <Slider value={[selectedLayer.height]} onValueChange={([v]) => updateLayer(selectedLayer.id, { height: v })} min={10} max={(canvasRef.current?.height || 600) * 2} step={1} />
                    </div>
                  </div>
                )}
              </>
            )}

            <div className="space-y-2">
              <label className="text-xs text-white/80">Opacity</label>
              <Slider value={[selectedLayer.opacity]} onValueChange={([v]) => updateLayer(selectedLayer.id, { opacity: v })} min={0} max={100} step={1} />
            </div>

            <div className="space-y-2">
              <label className="text-xs text-white/80">Blend Mode</label>
              <div className="relative">
                <select value={selectedLayer.blendMode} onChange={(e) => updateLayer(selectedLayer.id, { blendMode: e.target.value })} className="w-full bg-white/10 border border-white/20 rounded px-2 py-1 text-xs text-white appearance-none">
                  {blendModes.map(mode => <option key={mode} value={mode} className="bg-slate-800">{mode}</option>)}
                </select>
                <ChevronDown className="w-4 h-4 absolute right-2 top-1/2 -translate-y-1/2 pointer-events-none text-white/50" />
              </div>
            </div>

            {selectedLayer.type === 'text' && (
              <>
                <div className="space-y-2">
                  <label className="text-xs text-white/80">Text Content</label>
                  <input type="text" value={selectedLayer.text} onChange={(e) => updateLayer(selectedLayer.id, { text: e.target.value })} className="w-full bg-white/10 border border-white/20 rounded px-2 py-1 text-sm text-white" />
                </div>
                <div className="grid grid-cols-2 gap-2">
                  <div className="space-y-2">
                    <label className="text-xs text-white/80">Font Size</label>
                    <Slider value={[selectedLayer.fontSize]} onValueChange={([v]) => updateLayer(selectedLayer.id, { fontSize: v })} min={8} max={200} step={1} />
                  </div>
                  <div className="space-y-2">
                    <label className="text-xs text-white/80">Color</label>
                    <div className="relative">
                      <Button onClick={() => setShowColorPicker(!showColorPicker)} className="w-full h-8" style={{ backgroundColor: selectedLayer.color }} />
                      {showColorPicker && (
                        <div className="absolute z-10 bottom-full mb-2">
                          <HexColorPicker color={selectedLayer.color} onChange={(c) => updateLayer(selectedLayer.id, { color: c })} />
                        </div>
                      )}
                    </div>
                  </div>
                </div>
                <div className="space-y-2">
                  <label className="text-xs text-white/80">Font Family</label>
                  <div className="relative">
                    <select value={selectedLayer.fontFamily} onChange={(e) => updateLayer(selectedLayer.id, { fontFamily: e.target.value })} className="w-full bg-white/10 border-white/20 rounded px-2 py-1 text-xs text-white appearance-none" style={{ fontFamily: selectedLayer.fontFamily }}>
                      {fontFamilies.map(font => <option key={font} value={font} className="bg-slate-800" style={{ fontFamily: font }}>{font}</option>)}
                    </select>
                    <ChevronDown className="w-4 h-4 absolute right-2 top-1/2 -translate-y-1/2 pointer-events-none text-white/50" />
                  </div>
                </div>
              </>
            )}
          </motion.div>
        </AnimatePresence>
      )}
      <input ref={imageInputRef} type="file" accept="image/*" onChange={handleImageLayerUpload} className="hidden" />
    </motion.div>
  );
};

export default LayerPanel;