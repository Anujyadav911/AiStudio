import React from 'react';
import Sidebar from './components/Sidebar';
import EditorPanel from './components/EditorPanel';
import Canvas from './components/Canvas';
import PropertiesPanel from './components/PropertiesPanel';
import ExportModal from './components/ExportModal';

function App() {
  return (
    <div className="app-container">
      <Sidebar />
      <EditorPanel />
      <Canvas />
      <PropertiesPanel />
      <ExportModal />
    </div>
  );
}

export default App;
