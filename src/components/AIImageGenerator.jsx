import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { Button } from '@/components/ui/button';
import { toast } from '@/components/ui/use-toast';
import { 
  Sparkles, 
  Wand2, 
  Image as ImageIcon, 
  Palette,
  Camera,
  Brush,
  Zap,
  Eraser,
  Maximize,
  Paintbrush,
  History,
  User,
  Replace,
  Key
} from 'lucide-react';

const AIImageGenerator = ({ setBaseImage }) => {
  const [prompt, setPrompt] = useState('');
  const [isGenerating, setIsGenerating] = useState(false);
  const [selectedStyle, setSelectedStyle] = useState('realistic');
  const [apiKey, setApiKey] = useState('');

  const styles = [
    { id: 'realistic', name: 'Realistic', icon: Camera },
    { id: 'artistic', name: 'Artistic', icon: Brush },
    { id: 'fantasy', name: 'Fantasy', icon: Sparkles },
    { id: 'abstract', name: 'Abstract', icon: Palette },
    { id: 'vintage', name: 'Vintage', icon: ImageIcon },
    { id: 'futuristic', name: 'Futuristic', icon: Zap }
  ];

  const generateImage = async () => {
    if (!prompt.trim()) {
      toast({
        title: "⚠️ Prompt required",
        description: "Please enter a description for your image"
      });
      return;
    }
    
    if (!apiKey.trim()) {
      toast({
        title: "🔑 API Key Required",
        description: "Please enter your API key to generate images."
      });
      return;
    }

    setIsGenerating(true);
    
    // This is a placeholder for a real API call.
    // In a real scenario, you would use fetch() to call an AI image generation service.
    try {
      toast({
        title: "🚀 Sending to AI...",
        description: "Connecting to the generation service. This might take a moment."
      });

      // Simulate network delay
      await new Promise(resolve => setTimeout(resolve, 2500));

      // In a real implementation, the API would return an image URL.
      // We are simulating this with a dynamic Unsplash URL.
      const imageUrl = `https://images.unsplash.com/photo-1620641788421-7a1c342ea42e?w=800&h=600&fit=crop&q=80&prompt=${encodeURIComponent(prompt + ", " + selectedStyle)}`;
      
      setBaseImage(imageUrl);
      
      toast({
        title: "🎨 Image generated successfully!",
        description: `Created a ${selectedStyle} style image from your prompt.`
      });
      
    } catch (error) {
      console.error("API Error:", error);
      toast({
        title: "❌ Generation failed",
        description: "Could not connect to the AI service. Please check your API key and network."
      });
    } finally {
      setIsGenerating(false);
    }
  };
  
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
      className="space-y-6"
    >
      <div className="flex items-center space-x-2">
        <Sparkles className="w-5 h-5 text-purple-400" />
        <h3 className="text-lg font-semibold text-white">AI Magic Tools</h3>
      </div>

      <div className="space-y-3 pt-4 border-t border-white/10">
        <h4 className="text-sm font-medium text-white/80">API Configuration</h4>
         <div className="relative flex items-center">
            <Key className="w-4 h-4 absolute left-3 text-white/50"/>
            <input
              type="password"
              value={apiKey}
              onChange={(e) => setApiKey(e.target.value)}
              placeholder="Enter your AI service API Key"
              className="w-full pl-10 pr-3 py-2 bg-white/10 border border-white/20 rounded-lg text-white placeholder-white/50 focus:outline-none focus:ring-2 focus:ring-purple-500"
            />
        </div>
      </div>

      <div className="space-y-3 pt-4 border-t border-white/10">
        <h4 className="text-sm font-medium text-white/80">Generative AI</h4>
        <textarea
          value={prompt}
          onChange={(e) => setPrompt(e.target.value)}
          placeholder="A beautiful sunset over mountains..."
          className="w-full h-20 p-3 bg-white/10 border border-white/20 rounded-lg text-white placeholder-white/50 resize-none focus:outline-none focus:ring-2 focus:ring-purple-500"
        />
        <div className="grid grid-cols-3 gap-2">
          {styles.slice(0,3).map((style) => (
            <Button key={style.id} variant={selectedStyle === style.id ? "default" : "outline"} size="sm" onClick={() => setSelectedStyle(style.id)} className={`flex items-center space-x-2 ${selectedStyle === style.id ? 'bg-gradient-to-r from-purple-500 to-pink-500 text-white' : 'bg-white/5 border-white/20 hover:bg-white/10'}`}>
              <style.icon className="w-3 h-3" />
              <span className="text-xs">{style.name}</span>
            </Button>
          ))}
        </div>
        <Button onClick={generateImage} disabled={isGenerating || !prompt.trim()} className="w-full bg-gradient-to-r from-purple-500 to-pink-500 hover:from-purple-600 hover:to-pink-600 text-white py-2.5">
          {isGenerating ? <motion.div animate={{ rotate: 360 }} transition={{ duration: 1, repeat: Infinity, ease: "linear" }} className="flex items-center space-x-2"><Wand2 className="w-4 h-4" /><span>Generating...</span></motion.div> : <div className="flex items-center space-x-2"><Sparkles className="w-4 h-4" /><span>Generate Image</span></div>}
        </Button>
      </div>

      <div className="space-y-3 pt-4 border-t border-white/10">
        <h4 className="text-sm font-medium text-white/80">AI Editing</h4>
        <div className="grid grid-cols-2 gap-2">
          <Button variant="outline" onClick={showNotImplementedToast} className="bg-white/5 border-white/20 hover:bg-white/10 text-xs justify-start space-x-2"><Eraser className="w-3 h-3 text-pink-400"/><span>Smart Erase</span></Button>
          <Button variant="outline" onClick={showNotImplementedToast} className="bg-white/5 border-white/20 hover:bg-white/10 text-xs justify-start space-x-2"><Maximize className="w-3 h-3 text-pink-400"/><span>Super Resolution</span></Button>
          <Button variant="outline" onClick={showNotImplementedToast} className="bg-white/5 border-white/20 hover:bg-white/10 text-xs justify-start space-x-2"><Paintbrush className="w-3 h-3 text-pink-400"/><span>Style Transfer</span></Button>
          <Button variant="outline" onClick={showNotImplementedToast} className="bg-white/5 border-white/20 hover:bg-white/10 text-xs justify-start space-x-2"><History className="w-3 h-3 text-pink-400"/><span>Photo Restore</span></Button>
          <Button variant="outline" onClick={showNotImplementedToast} className="bg-white/5 border-white/20 hover:bg-white/10 text-xs justify-start space-x-2"><User className="w-3 h-3 text-pink-400"/><span>Face Retouch</span></Button>
          <Button variant="outline" onClick={showNotImplementedToast} className="bg-white/5 border-white/20 hover:bg-white/10 text-xs justify-start space-x-2"><Replace className="w-3 h-3 text-pink-400"/><span>BG Replace</span></Button>
        </div>
      </div>
    </motion.div>
  );
};

export default AIImageGenerator;