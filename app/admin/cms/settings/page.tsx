'use client'

import { AdminSidebar } from '@/components/admin/admin-sidebar'
import Link from 'next/link'

export default function SiteSettings() {
  const [branding, setBranding] = useState({
    brandName: 'EntityFashionCloset',
    tagline: 'Luxury is in the details',
    primaryColor: '#FF1493',
    secondaryColor: '#000000'
  })

  const [saved, setSaved] = useState(false)

  const handleSave = () => {
    setSaved(true)
    setTimeout(() => setSaved(false), 2000)
  }

  return (
    <div className="bg-slate-950 min-h-screen flex">
      <AdminSidebar />
      <div className="flex-1 lg:ml-64 p-8">
        <h1 className="text-3xl font-bold text-white mb-8">Site Settings</h1>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
          {/* Branding */}
          <div className="bg-slate-900 p-6 rounded-lg">
            <h2 className="text-xl font-semibold text-white mb-6">Branding</h2>
            <div className="space-y-4">
              <div>
                <label className="block text-sm font-medium text-gray-200 mb-2">Brand Name</label>
                <input
                  type="text"
                  value={branding.brandName}
                  onChange={(e) => setBranding({...branding, brandName: e.target.value})}
                  className="w-full px-4 py-2 bg-slate-800 border border-slate-700 rounded text-white"
                />
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-200 mb-2">Tagline</label>
                <input
                  type="text"
                  value={branding.tagline}
                  onChange={(e) => setBranding({...branding, tagline: e.target.value})}
                  className="w-full px-4 py-2 bg-slate-800 border border-slate-700 rounded text-white"
                />
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-200 mb-2">Primary Color</label>
                <input
                  type="color"
                  value={branding.primaryColor}
                  onChange={(e) => setBranding({...branding, primaryColor: e.target.value})}
                  className="w-full h-10 rounded cursor-pointer"
                />
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-200 mb-2">Secondary Color</label>
                <input
                  type="color"
                  value={branding.secondaryColor}
                  onChange={(e) => setBranding({...branding, secondaryColor: e.target.value})}
                  className="w-full h-10 rounded cursor-pointer"
                />
              </div>
            </div>
          </div>

          {/* Social Links */}
          <div className="bg-slate-900 p-6 rounded-lg">
            <h2 className="text-xl font-semibold text-white mb-6">Social Media</h2>
            <div className="space-y-4">
              {['Instagram', 'Facebook', 'Twitter', 'TikTok'].map((platform) => (
                <div key={platform}>
                  <label className="block text-sm font-medium text-gray-200 mb-2">{platform}</label>
                  <input
                    type="text"
                    placeholder={`@username`}
                    className="w-full px-4 py-2 bg-slate-800 border border-slate-700 rounded text-white"
                  />
                </div>
              ))}
            </div>
          </div>
        </div>

        <div className="mt-8 flex justify-end">
          <button onClick={handleSave} className="px-6 py-2 bg-blue-600 text-white rounded hover:bg-blue-700">
            Save Settings
          </button>
        </div>

        {saved && <div className="fixed bottom-4 right-4 bg-green-600 text-white px-4 py-2 rounded">Settings saved!</div>}
      </div>
    </div>
  )
}

import { useState } from 'react'
