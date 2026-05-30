import { WorkspaceProvider } from './context/WorkspaceContext';
import { RateProvider } from './context/RateContext';
import TopBar from './components/TopBar';
import Sidebar from './components/Sidebar';
import Canvas from './components/Canvas';
import DiagPanel from './components/DiagPanel';

export default function App() {
  return (
    <WorkspaceProvider>
      <RateProvider>
        <div className="app-shell">
          <TopBar />
          <div className="app-body">
            <Sidebar />
            <Canvas />
            <DiagPanel />
          </div>
        </div>
      </RateProvider>
    </WorkspaceProvider>
  );
}
