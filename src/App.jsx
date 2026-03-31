import { useEffect, useMemo, useState } from 'react';
import axios from 'axios';
import { AnimatePresence, motion } from 'framer-motion';
import { Camera, ScanSearch, Sparkles, WifiOff } from 'lucide-react';
import CameraViewport from './components/CameraViewport';
import BottomSheet from './components/BottomSheet';

const tabs = ['Manuals', 'Notes', 'Add (+)', 'Visibility'];

export default function App() {
  const [scene, setScene] = useState(null);
  const [selectedId, setSelectedId] = useState(null);
  const [activePanel, setActivePanel] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  const fetchScene = async () => {
    try {
      setLoading(true);
      setError('');
      const { data } = await axios.get('/api/scene');
      setScene(data);
      setSelectedId((current) => current ?? data.objects[0]?.id ?? null);
    } catch (err) {
      setError('Unable to load the anchored object scene. Please retry.');
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchScene();
  }, []);

  const selectedObject = useMemo(
    () => scene?.objects.find((item) => item.id === selectedId) ?? null,
    [scene, selectedId]
  );

  const handleSelect = (id) => {
    setSelectedId(id);
    setActivePanel(null);
  };

  return (
    <main className="min-h-screen bg-ink-950 text-white">
      <section className="mx-auto flex min-h-screen w-full max-w-xl flex-col overflow-hidden bg-ink-950 shadow-2xl lg:max-w-5xl lg:flex-row lg:rounded-[32px] lg:border lg:border-white/10 lg:my-6">
        <div className="relative flex min-h-[70vh] flex-1 flex-col bg-gradient-to-b from-ink-900 via-ink-950 to-ink-950">
          <div className="absolute inset-x-0 top-0 z-20 px-5 pt-5">
            <motion.div
              initial={{ opacity: 0, y: -16 }}
              animate={{ opacity: 1, y: 0 }}
              className="rounded-[28px] border border-white/10 bg-white/8 p-4 backdrop-blur-xl"
            >
              <div className="flex items-start justify-between gap-4">
                <div>
                  <p className="mb-2 inline-flex items-center gap-2 rounded-full bg-brand-500/20 px-3 py-1 text-sm font-medium text-brand-100">
                    <Sparkles className="h-4 w-4" />
                    Tap reality → unlock information
                  </p>
                  <h1 className="text-3xl font-extrabold tracking-tight text-white md:text-5xl">
                    Object Anchoring Studio
                  </h1>
                  <p className="mt-2 max-w-md text-base leading-relaxed text-ink-200">
                    A production-style prototype for object-triggered spatial information, with anchored bubbles, selection glow, and bottom-sheet details.
                  </p>
                </div>
                <div className="rounded-2xl bg-white/10 p-3 text-brand-100">
                  <Camera className="h-7 w-7" />
                </div>
              </div>
            </motion.div>
          </div>

          <div className="relative flex-1 pt-40 lg:pt-36">
            {loading ? (
              <div className="flex h-full items-center justify-center px-5">
                <div className="w-full rounded-[28px] border border-white/10 bg-white/5 p-6 text-center backdrop-blur-xl">
                  <ScanSearch className="mx-auto mb-4 h-10 w-10 animate-pulse text-brand-300" />
                  <p className="text-lg font-semibold">Scanning anchored objects…</p>
                  <p className="mt-2 text-base text-ink-300">Loading a simulated multi-object scene with screen-space tracking.</p>
                </div>
              </div>
            ) : error ? (
              <div className="flex h-full items-center justify-center px-5">
                <div className="w-full rounded-[28px] border border-alert-500/30 bg-alert-500/10 p-6 text-center backdrop-blur-xl">
                  <WifiOff className="mx-auto mb-4 h-10 w-10 text-alert-300" />
                  <p className="text-lg font-semibold text-white">{error}</p>
                  <button
                    onClick={fetchScene}
                    className="mt-4 min-h-[44px] rounded-full bg-brand-500 px-6 py-3 text-base font-semibold text-white transition hover:brightness-110 active:scale-[0.98]"
                  >
                    Retry scene load
                  </button>
                </div>
              </div>
            ) : (
              <CameraViewport
                scene={scene}
                selectedObject={selectedObject}
                onSelect={handleSelect}
                onOpenPanel={setActivePanel}
              />
            )}
          </div>
        </div>

        <aside className="border-t border-white/10 bg-ink-900/95 px-4 py-5 backdrop-blur-xl lg:w-[420px] lg:border-l lg:border-t-0 lg:px-6 lg:py-6">
          <div className="mb-4 flex items-center justify-between">
            <div>
              <p className="text-sm font-medium uppercase tracking-[0.24em] text-brand-200">System overview</p>
              <h2 className="mt-1 text-2xl font-bold tracking-tight">Spatial interaction spec</h2>
            </div>
            <div className="rounded-2xl bg-brand-500/15 px-3 py-2 text-sm font-semibold text-brand-100">
              {scene?.objects?.length ?? 0} objects
            </div>
          </div>

          <div className="space-y-4">
            {(scene?.objects ?? []).map((item, index) => (
              <motion.button
                key={item.id}
                initial={{ opacity: 0, y: 16 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: index * 0.08 }}
                onClick={() => handleSelect(item.id)}
                className={`min-h-[44px] w-full rounded-[24px] p-4 text-left transition ${
                  selectedId === item.id
                    ? 'bg-brand-500 text-white shadow-[0_0_0_1px_rgba(125,211,252,0.25)]'
                    : 'bg-white/5 text-ink-100 hover:bg-white/10'
                }`}
              >
                <div className="flex items-center justify-between gap-3">
                  <div>
                    <p className="text-lg font-semibold">{item.label}</p>
                    <p className="mt-1 text-sm text-white/70">{item.systemData.specs}</p>
                  </div>
                  <div className="rounded-full bg-black/20 px-3 py-1 text-sm font-semibold">
                    {item.confidence}%
                  </div>
                </div>
              </motion.button>
            ))}
          </div>

          <AnimatePresence mode="wait">
            {selectedObject && (
              <BottomSheet
                key={selectedObject.id + (activePanel ?? 'overview')}
                object={selectedObject}
                activePanel={activePanel}
                tabs={tabs}
                onTabChange={setActivePanel}
              />
            )}
          </AnimatePresence>
        </aside>
      </section>
    </main>
  );
}
