import React, { useState, useRef, useEffect, useCallback } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Button } from '@/components/ui/button';
import { toast } from '@/components/ui/use-toast';
import { 
  Download, 
  Upload, 
  Palette, 
  Layers, 
  Sparkles, 
  Image as ImageIcon,
  Undo,
  Redo,
  MousePointer,
  Droplet,
  Shapes
} from 'lucide-react';
import AIImageGenerator from '@/components/AIImageGenerator';
import FilterPanel from '@/components/FilterPanel';
import LayerPanel from '@/components/LayerPanel';
import AdvancedToolsPanel from '@/components/AdvancedToolsPanel';

const ImageEditor = () => {
  const [layers, setLayers] = useState([]);
  const [activePanel, setActivePanel] = useState('layers');
  const [filters, setFilters] = useState({
    brightness: 100,
    contrast: 100,
    saturation: 100,
    blur: 0,
    sepia: 0,
    hue: 0
  });
  const [history, setHistory] = useState([]);
  const [historyIndex, setHistoryIndex] = useState(-1);
  const [selectedLayerId, setSelectedLayerId] = useState(null);
  const canvasRef = useRef(null);
  const fileInputRef = useRef(null);
  const imageCache = useRef({});

  const drawCanvas = useCallback(async () => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');

    const baseLayer = layers.find(l => l.isBase);
    if (!baseLayer) {
      ctx.clearRect(0, 0, canvas.width, canvas.height);
      return;
    }

    const loadImage = (src) => {
      if (imageCache.current[src]) {
        return Promise.resolve(imageCache.current[src]);
      }
      return new Promise((resolve, reject) => {
        const img = new Image();
        img.crossOrigin = 'anonymous';
        img.onload = () => {
          imageCache.current[src] = img;
          resolve(img);
        };
        img.onerror = reject;
        img.src = src;
      });
    };

    try {
        const baseImage = await loadImage(baseLayer.src);
        canvas.width = baseImage.width;
        canvas.height = baseImage.height;

        ctx.filter = `
        brightness(${filters.brightness}%) 
        contrast(${filters.contrast}%) 
        saturate(${filters.saturation}%) 
        blur(${filters.blur}px) 
        sepia(${filters.sepia}%) 
        hue-rotate(${filters.hue}deg)
        `;
        ctx.drawImage(baseImage, 0, 0);
        ctx.filter = 'none';

        for (const layer of layers) {
        if (layer.isBase || !layer.visible) continue;

        ctx.globalAlpha = layer.opacity / 100;
        ctx.globalCompositeOperation = layer.blendMode;

        if (layer.type === 'image') {
            try {
            const layerImage = await loadImage(layer.src);
            ctx.drawImage(layerImage, layer.x, layer.y, layer.width, layer.height);
            } catch (error) {
            console.error('Error loading layer image:', error);
            }
        } else if (layer.type === 'text') {
            ctx.font = `${layer.fontSize}px ${layer.fontFamily}`;
            ctx.fillStyle = layer.color;
            ctx.fillText(layer.text, layer.x, layer.y);
        }
        }

        ctx.globalAlpha = 1.0;
        ctx.globalCompositeOperation = 'source-over';
    } catch (error) {
        console.error("Error loading base image:", error);
        ctx.clearRect(0, 0, canvas.width, canvas.height);
    }
  }, [layers, filters]);

  useEffect(() => {
    drawCanvas();
  }, [drawCanvas]);

  const addToHistory = (newLayers) => {
    const newHistory = history.slice(0, historyIndex + 1);
    newHistory.push(newLayers);
    setHistory(newHistory);
    setHistoryIndex(newHistory.length - 1);
  };

  const handleStateChange = (newLayers) => {
    setLayers(newLayers);
    addToHistory(newLayers);
  };

  const undo = () => {
    if (historyIndex > 0) {
      setHistoryIndex(historyIndex - 1);
      setLayers(history[historyIndex - 1]);
      toast({ title: "↩️ Undone!", description: "Previous action has been reverted" });
    }
  };

  const redo = () => {
    if (historyIndex < history.length - 1) {
      setHistoryIndex(historyIndex + 1);
      setLayers(history[historyIndex + 1]);
      toast({ title: "↪️ Redone!", description: "Action has been restored" });
    }
  };

  const handleImageUpload = (event) => {
    const file = event.target.files[0];
    if (file) {
      const reader = new FileReader();
      reader.onload = (e) => {
        const newImage = new Image();
        newImage.crossOrigin = 'anonymous';
        newImage.onload = () => {
          const newLayer = {
            id: Date.now(),
            type: 'image',
            src: e.target.result,
            isBase: true,
            visible: true,
            opacity: 100,
            blendMode: 'source-over',
            x: 0, y: 0,
            width: newImage.width,
            height: newImage.height,
            name: 'Background'
          };
          handleStateChange([newLayer]);
          setSelectedLayerId(newLayer.id);
          toast({ title: "✨ Image uploaded successfully!", description: "Ready to start editing your masterpiece!" });
        };
        newImage.src = e.target.result;
      };
      reader.readAsDataURL(file);
    }
  };

  const setBaseImage = (src) => {
    const newImage = new Image();
    newImage.crossOrigin = 'anonymous';
    newImage.onload = () => {
      const newLayer = {
        id: Date.now(),
        type: 'image',
        src: src,
        isBase: true,
        visible: true,
        opacity: 100,
        blendMode: 'source-over',
        x: 0, y: 0,
        width: newImage.width,
        height: newImage.height,
        name: 'Background'
      };
      handleStateChange([newLayer]);
      setSelectedLayerId(newLayer.id);
    };
    newImage.src = src;
  };

  const downloadImage = () => {
    if (!canvasRef.current || layers.length === 0) {
      toast({ title: "🚧 No image to download!", description: "Please upload or generate an image first." });
      return;
    }
    const canvas = canvasRef.current;
    const link = document.createElement('a');
    link.download = 'edited-image.png';
    link.href = canvas.toDataURL('image/png');
    link.click();
    toast({ title: "📥 Image downloaded!", description: "Your masterpiece has been saved successfully" });
  };

  const toolbarButtons = [
    { id: 'layers', icon: Layers, label: 'Layers' },
    { id: 'filters', icon: Palette, label: 'Adjust' },
    { id: 'tools', icon: Droplet, label: 'Tools' },
    { id: 'ai-generator', icon: Sparkles, label: 'AI' },
  ];

  return (
    <div className="min-h-screen flex flex-col bg-gradient-to-br from-slate-900 via-purple-900 to-indigo-900">
      <motion.header 
        initial={{ y: -50, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        className="bg-black/20 backdrop-blur-lg border-b border-white/10 p-4"
      >
        <div className="flex items-center justify-between">
          <div className="flex items-center space-x-2">
            <ImageIcon className="w-8 h-8 text-purple-400" />
            <h1 className="text-2xl font-bold bg-gradient-to-r from-purple-400 to-pink-400 bg-clip-text text-transparent">
              PhotoStudio Pro
            </h1>
          </div>
          <div className="flex items-center space-x-2">
            <Button variant="outline" size="sm" onClick={undo} disabled={historyIndex <= 0} className="bg-white/10 border-white/20 hover:bg-white/20"><Undo className="w-4 h-4" /></Button>
            <Button variant="outline" size="sm" onClick={redo} disabled={historyIndex >= history.length - 1} className="bg-white/10 border-white/20 hover:bg-white/20"><Redo className="w-4 h-4" /></Button>
            <Button variant="outline" size="sm" onClick={() => fileInputRef.current?.click()} className="bg-white/10 border-white/20 hover:bg-white/20"><Upload className="w-4 h-4 mr-2" />Upload</Button>
            <Button variant="outline" size="sm" onClick={downloadImage} className="bg-white/10 border-white/20 hover:bg-white/20"><Download className="w-4 h-4 mr-2" />Download</Button>
          </div>
        </div>
      </motion.header>

      <div className="flex flex-1 overflow-hidden">
        <motion.aside 
          initial={{ x: -300, opacity: 0 }}
          animate={{ x: 0, opacity: 1 }}
          className="w-80 bg-black/20 backdrop-blur-lg border-r border-white/10 p-4 flex flex-col"
        >
          <div className="flex space-x-2 mb-6">
            {toolbarButtons.map((button) => (
              <Button
                key={button.id}
                variant={activePanel === button.id ? "default" : "outline"}
                size="sm"
                onClick={() => setActivePanel(button.id)}
                className={`flex-1 ${activePanel === button.id ? 'bg-gradient-to-r from-purple-500 to-pink-500 text-white' : 'bg-white/10 border-white/20 hover:bg-white/20'}`}
              >
                <button.icon className="w-4 h-4" />
              </Button>
            ))}
          </div>
          <div className="flex-1 overflow-y-auto pr-1">
            <AnimatePresence mode="wait">
              {activePanel === 'layers' && (
                <LayerPanel 
                  layers={layers} 
                  setLayers={handleStateChange}
                  selectedLayerId={selectedLayerId}
                  setSelectedLayerId={setSelectedLayerId}
                  canvasRef={canvasRef}
                />
              )}
              {activePanel === 'filters' && (
                <FilterPanel 
                  filters={filters} 
                  setFilters={setFilters}
                  disabled={layers.length === 0}
                />
              )}
              {activePanel === 'tools' && (
                <AdvancedToolsPanel />
              )}
              {activePanel === 'ai-generator' && (
                <AIImageGenerator 
                  setBaseImage={setBaseImage}
                />
              )}
            </AnimatePresence>
          </div>
        </motion.aside>

        <motion.main 
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          className="flex-1 p-8 flex items-center justify-center"
        >
          <div className="relative">
            {layers.length > 0 ? (
              <div className="relative bg-white/5 backdrop-blur-sm rounded-2xl p-4 border border-white/10">
                <canvas ref={canvasRef} className="max-w-full max-h-[70vh] rounded-lg shadow-2xl" />
              </div>
            ) : (
              <motion.div 
                initial={{ y: 20, opacity: 0 }}
                animate={{ y: 0, opacity: 1 }}
                className="text-center p-12 bg-white/5 backdrop-blur-sm rounded-2xl border border-white/10 border-dashed"
              >
                <ImageIcon className="w-24 h-24 mx-auto mb-6 text-purple-400/50" />
                <h2 className="text-2xl font-bold mb-4 bg-gradient-to-r from-purple-400 to-pink-400 bg-clip-text text-transparent">
                  Start Your Creative Journey
                </h2>
                <p className="text-white/60 mb-6 max-w-md">
                  Upload an image to begin editing or use our AI generator to create something amazing from scratch
                </p>
                <div className="space-y-3">
                  <Button onClick={() => fileInputRef.current?.click()} className="bg-gradient-to-r from-purple-500 to-pink-500 hover:from-purple-600 hover:to-pink-600 text-white px-8 py-3"><Upload className="w-5 h-5 mr-2" />Upload Image</Button>
                  <div className="text-white/40">or</div>
                  <Button variant="outline" onClick={() => setActivePanel('ai-generator')} className="bg-white/10 border-white/20 hover:bg-white/20 px-8 py-3"><Sparkles className="w-5 h-5 mr-2" />Generate with AI</Button>
                </div>
              </motion.div>
            )}
          </div>
        </motion.main>
      </div>

      <input ref={fileInputRef} type="file" accept="image/*" onChange={handleImageUpload} className="hidden" />
    </div>
  );
};

export default ImageEditor;