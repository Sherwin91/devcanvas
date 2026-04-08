import CanvasNavbar from '../components/canvas/CanvasNavbar';
import CanvasSidebar from '../components/canvas/CanvasSidebar';
import Canvas from '../components/canvas/Canvas';
import CanvasControls from '../components/canvas/CanvasControls';
import PropertiesPanel from '../components/canvas/PropertiesPanel';
import CanvasFooter from '../components/canvas/CanvasFooter';
import useTheme from '../hooks/useTheme';

export default function CanvasPage() {
  const { isDark, toggleTheme } = useTheme();

  return (
    <div className="relative h-screen w-screen overflow-hidden bg-slate-100 transition-colors duration-300 dark:bg-slate-900">
      <CanvasNavbar isDark={isDark} onToggleTheme={toggleTheme} />

      <main className="relative flex h-screen w-screen overflow-hidden pt-20">
        <CanvasSidebar />

        <section className="relative flex-grow overflow-hidden">
          <div
            className="absolute inset-0"
            style={{
              backgroundImage: isDark
                ? 'radial-gradient(#444854 1px, transparent 1px)'
                : 'radial-gradient(#cbd5e1 1px, transparent 1px)',
              backgroundSize: '32px 32px',
              opacity: isDark ? 0.15 : 0.7,
            }}
          ></div>

          <Canvas />
          <CanvasControls />
        </section>

        <PropertiesPanel />
      </main>

      <CanvasFooter />
    </div>
  );
}
