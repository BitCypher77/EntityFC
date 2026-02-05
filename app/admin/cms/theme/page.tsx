'use client'

import { useState } from 'react'
import { AdminSidebar } from '@/components/admin/admin-sidebar'

export default function ThemeCustomizer() {
  const [theme, setTheme] = useState({
    headerStyle: 'default',
    footerStyle: 'default',
    accentColor: '#FF1493',
    backgroundColor: '#FFFFFF',
    textColor: '#000000',
    showBrandImage: true,
    showTestimonials: true,
    showNewsletterSignup: true,
    showBlogSection: true,
  })

  const toggleOption = (key: string) => {
    setTheme({
      ...theme,
      [key]: !theme[key as keyof typeof theme]
    })
  }

  return (
    <div className="bg-slate-950 min-h-screen flex">
      <AdminSidebar />
      <div className="flex-1 lg:ml-64 p-8">
        <h1 className="text-3xl font-bold text-white mb-8">Theme Customizer</h1>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
          <div className="space-y-6">
            <div className="bg-slate-900 p-6 rounded-lg">
              <h2 className="text-lg font-semibold text-white mb-4">Layout Sections</h2>
              <div className="space-y-3">
                {[
                  { key: 'showBrandImage', label: 'Brand Image Section' },
                  { key: 'showTestimonials', label: 'Testimonials' },
                  { key: 'showNewsletterSignup', label: 'Newsletter Signup' },
                  { key: 'showBlogSection', label: 'Blog Section' },
                ].map((item) => (
                  <label key={item.key} className="flex items-center space-x-3 cursor-pointer">
                    <input
                      type="checkbox"
                      checked={theme[item.key as keyof typeof theme] as boolean}
                      onChange={() => toggleOption(item.key)}
                      className="w-4 h-4 rounded"
                    />
                    <span className="text-gray-200">{item.label}</span>
                  </label>
                ))}
              </div>
            </div>

            <div className="bg-slate-900 p-6 rounded-lg">
              <h2 className="text-lg font-semibold text-white mb-4">Header & Footer</h2>
              <div className="space-y-4">
                <div>
                  <label className="block text-sm font-medium text-gray-200 mb-2">Header Style</label>
                  <select value={theme.headerStyle} onChange={(e) => setTheme({...theme, headerStyle: e.target.value})} className="w-full px-4 py-2 bg-slate-800 border border-slate-700 rounded text-white">
                    <option value="default">Default</option>
                    <option value="minimal">Minimal</option>
                    <option value="centered">Centered</option>
                  </select>
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-200 mb-2">Footer Style</label>
                  <select value={theme.footerStyle} onChange={(e) => setTheme({...theme, footerStyle: e.target.value})} className="w-full px-4 py-2 bg-slate-800 border border-slate-700 rounded text-white">
                    <option value="default">Default</option>
                    <option value="minimal">Minimal</option>
                    <option value="expanded">Expanded</option>
                  </select>
                </div>
              </div>
            </div>
          </div>

          <div className="space-y-6">
            <div className="bg-slate-900 p-6 rounded-lg">
              <h2 className="text-lg font-semibold text-white mb-4">Color Scheme</h2>
              <div className="space-y-4">
                <div>
                  <label className="block text-sm font-medium text-gray-200 mb-2">Accent Color</label>
                  <input type="color" value={theme.accentColor} onChange={(e) => setTheme({...theme, accentColor: e.target.value})} className="w-full h-10 rounded cursor-pointer" />
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-200 mb-2">Background Color</label>
                  <input type="color" value={theme.backgroundColor} onChange={(e) => setTheme({...theme, backgroundColor: e.target.value})} className="w-full h-10 rounded cursor-pointer" />
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-200 mb-2">Text Color</label>
                  <input type="color" value={theme.textColor} onChange={(e) => setTheme({...theme, textColor: e.target.value})} className="w-full h-10 rounded cursor-pointer" />
                </div>
              </div>
            </div>

            <button className="w-full px-6 py-3 bg-blue-600 text-white rounded hover:bg-blue-700 font-medium">
              Save Theme
            </button>
          </div>
        </div>
      </div>
    </div>
  )
}
