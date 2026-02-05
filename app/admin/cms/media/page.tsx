'use client'

import { useState } from 'react'
import { AdminSidebar } from '@/components/admin/admin-sidebar'

export default function MediaLibrary() {
  const [media, setMedia] = useState([
    { id: '1', name: 'spring-collection.jpg', size: '2.4 MB', date: '2026-02-01', type: 'image' },
    { id: '2', name: 'brand-logo.png', size: '156 KB', date: '2026-01-15', type: 'image' },
    { id: '3', name: 'product-showcase.mp4', size: '45 MB', date: '2026-01-10', type: 'video' },
  ])

  return (
    <div className="bg-slate-950 min-h-screen flex">
      <AdminSidebar />
      <div className="flex-1 lg:ml-64 p-8">
        <div className="flex justify-between items-center mb-8">
          <h1 className="text-3xl font-bold text-white">Media Library</h1>
          <button className="px-4 py-2 bg-blue-600 text-white rounded hover:bg-blue-700">
            Upload Files
          </button>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 mb-8">
          {media.map((file) => (
            <div key={file.id} className="bg-slate-900 p-4 rounded-lg border border-slate-700 hover:border-blue-500">
              <div className="w-full h-40 bg-slate-800 rounded mb-4 flex items-center justify-center">
                <span className="text-4xl">{file.type === 'image' ? '🖼️' : '🎬'}</span>
              </div>
              <p className="text-white font-medium truncate">{file.name}</p>
              <p className="text-xs text-gray-400">{file.size}</p>
              <p className="text-xs text-gray-500">{file.date}</p>
              <div className="mt-4 space-x-2">
                <button className="text-blue-400 hover:text-blue-300 text-sm">Copy URL</button>
                <button className="text-red-400 hover:text-red-300 text-sm">Delete</button>
              </div>
            </div>
          ))}
        </div>

        <div className="border-2 border-dashed border-slate-700 rounded-lg p-12 text-center">
          <p className="text-gray-400 mb-2">Drag and drop files here or click to browse</p>
          <button className="text-blue-400 hover:text-blue-300">Select Files</button>
        </div>
      </div>
    </div>
  )
}
