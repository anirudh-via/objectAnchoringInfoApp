import { motion } from 'framer-motion';
import { Eye, FileText, Images, Lock, Mic, NotebookPen, PlusCircle, ShieldCheck } from 'lucide-react';

const tabIcons = {
  Manuals: FileText,
  Notes: NotebookPen,
  'Add (+)': PlusCircle,
  Visibility: Eye,
};

export default function BottomSheet({ object, activePanel, tabs, onTabChange }) {
  const currentTab = activePanel ?? 'Manuals';

  return (
    <motion.div
      initial={{ opacity: 0, y: 24 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: 24 }}
      className="mt-5 rounded-[28px] bg-white/6 p-4 shadow-2xl ring-1 ring-white/10 backdrop-blur-xl"
    >
      <div className="mb-4 flex items-start justify-between gap-3">
        <div>
          <p className="text-sm uppercase tracking-[0.24em] text-brand-200">Selected object</p>
          <h3 className="mt-1 text-2xl font-bold tracking-tight text-white">{object.label}</h3>
          <p className="mt-1 text-sm text-ink-200">{object.systemData.warranty}</p>
        </div>
        <div className="rounded-2xl bg-brand-500/15 px-3 py-2 text-sm font-semibold text-brand-100">
          {object.visibility}
        </div>
      </div>

      <div className="grid grid-cols-2 gap-3">
        {tabs.map((tab) => {
          const Icon = tabIcons[tab];
          const active = currentTab === tab;
          return (
            <button
              key={tab}
              onClick={() => onTabChange(tab)}
              className={`min-h-[44px] rounded-2xl px-4 py-3 text-left transition ${
                active ? 'bg-brand-500 text-white' : 'bg-white/5 text-ink-100 hover:bg-white/10'
              }`}
            >
              <span className="inline-flex items-center gap-2 text-sm font-semibold">
                <Icon className="h-4 w-4" />
                {tab}
              </span>
            </button>
          );
        })}
      </div>

      <div className="mt-4 rounded-[24px] bg-ink-950/70 p-4">
        {currentTab === 'Manuals' && (
          <div className="space-y-3 text-sm text-ink-100">
            <div className="rounded-2xl bg-white/5 p-4">
              <p className="font-semibold text-white">Specifications</p>
              <p className="mt-1 leading-relaxed text-ink-200">{object.systemData.specs}</p>
            </div>
            <div className="rounded-2xl bg-white/5 p-4">
              <p className="font-semibold text-white">Product details</p>
              <p className="mt-1 leading-relaxed text-ink-200">{object.systemData.details}</p>
            </div>
          </div>
        )}

        {currentTab === 'Notes' && (
          <div className="space-y-3 text-sm text-ink-100">
            {object.userData.notes.map((note) => (
              <div key={note.id} className="rounded-2xl bg-white/5 p-4">
                <p className="font-semibold text-white">{note.title}</p>
                <p className="mt-1 leading-relaxed text-ink-200">{note.body}</p>
              </div>
            ))}
          </div>
        )}

        {currentTab === 'Add (+)' && (
          <div className="grid gap-3 text-sm text-ink-100">
            <div className="rounded-2xl bg-white/5 p-4"><span className="inline-flex items-center gap-2 font-semibold text-white"><NotebookPen className="h-4 w-4 text-user-500" /> Text note</span></div>
            <div className="rounded-2xl bg-white/5 p-4"><span className="inline-flex items-center gap-2 font-semibold text-white"><Mic className="h-4 w-4 text-user-600" /> Voice recording</span></div>
            <div className="rounded-2xl bg-white/5 p-4"><span className="inline-flex items-center gap-2 font-semibold text-white"><Images className="h-4 w-4 text-brand-300" /> Image attachment</span></div>
          </div>
        )}

        {currentTab === 'Visibility' && (
          <div className="grid gap-3 text-sm text-ink-100">
            {[
              ['Private', Lock],
              ['Shared', ShieldCheck],
              ['Public', Eye],
            ].map(([label, Icon]) => (
              <div key={label} className={`rounded-2xl p-4 ${object.visibility === label ? 'bg-brand-500/20 text-white' : 'bg-white/5'}`}>
                <span className="inline-flex items-center gap-2 font-semibold"><Icon className="h-4 w-4" /> {label}</span>
              </div>
            ))}
          </div>
        )}
      </div>
    </motion.div>
  );
}
