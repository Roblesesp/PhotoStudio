import React from 'react';
import { Helmet } from 'react-helmet';
import ImageEditor from '@/components/ImageEditor';
import { Toaster } from '@/components/ui/toaster';

function App() {
  return (
    <>
      <Helmet>
        <title>PhotoStudio Pro - Advanced Image Editor</title>
        <meta name="description" content="Professional image editor with AI-powered image generation, filters, layers, and advanced editing tools" />
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="true" />
        <link href="https://fonts.googleapis.com/css2?family=Roboto:wght@400;700&family=Lobster&family=Pacifico&family=Source+Code+Pro&display=swap" rel="stylesheet" />
      </Helmet>
      <div className="min-h-screen bg-gradient-to-br from-slate-900 via-purple-900 to-indigo-900">
        <ImageEditor />
        <Toaster />
      </div>
    </>
  );
}

export default App;