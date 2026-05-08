import { ReactNode } from 'react'
import { motion } from 'framer-motion'

export interface Tab {
  id: string
  label: string
  icon: ReactNode
}

interface CollaborateTabsProps {
  tabs: Tab[]
  activeTab: string
  onTabChange: (id: string) => void
  children: ReactNode
}

export default function CollaborateTabs({
  tabs,
  activeTab,
  onTabChange,
  children,
}: CollaborateTabsProps) {
  return (
    <div>
      <div className="flex gap-1 bg-obsidian/60 rounded-lg p-1 mb-8 overflow-x-auto">
        {tabs.map((tab) => (
          <button
            key={tab.id}
            onClick={() => onTabChange(tab.id)}
            className={`relative flex-1 min-w-0 flex items-center justify-center gap-2 px-4 py-3 rounded-md text-sm font-medium transition-colors duration-200 whitespace-nowrap ${
              activeTab === tab.id
                ? 'text-onyx'
                : 'text-muted hover:text-sand'
            }`}
          >
            {activeTab === tab.id && (
              <motion.div
                layoutId="tab-bg"
                className="absolute inset-0 bg-gold rounded-md"
                transition={{ type: 'spring', stiffness: 400, damping: 30 }}
              />
            )}
            <span className="relative z-10 flex items-center gap-2">
              {tab.icon}
              {tab.label}
            </span>
          </button>
        ))}
      </div>

      <motion.div
        key={activeTab}
        initial={{ opacity: 0, y: 8 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.25 }}
      >
        {children}
      </motion.div>
    </div>
  )
}
