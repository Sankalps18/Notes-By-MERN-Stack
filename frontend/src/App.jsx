import { Route, Routes } from 'react-router'

import HomePage from './pages/HomePage'
import CreatePage from './pages/CreatePage'
import NoteDetailPage from './pages/NoteDetailPage'

function App() {
  return (
    <div data-theme="forest" className="relative min-h-screen w-full">
      <div className="min-h-screen w-full bg-[radial-gradient(135%_125%_at_50%_10%,#000_75%,#00FF9D_100%)]">
        <Routes>
          <Route path="/" element={<HomePage />} />
          <Route path="/create" element={<CreatePage />} />
          <Route path="/note/:id" element={<NoteDetailPage />} />
        </Routes>
      </div>
    </div>
  );
};

export default App
