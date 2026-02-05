'use client'

import { useState } from 'react'
import { AdminSidebar } from '@/components/admin/admin-sidebar'
import Link from 'next/link'

export default function CMSPostEditor({ params }: { params: { id: string } }) {
  const [title, setTitle] = useState('Spring Fashion Trends 2026')
  const [slug, setSlug] = useState('spring-fashion-trends-2026')
  const [excerpt, setExcerpt] = useState('Discover the hottest fashion trends for spring 2026...')
  const [content, setContent] = useState('Full blog post content here...')
  const [status, setStatus] = useState('published')
  const [saving, setSaving] = useState(false)

  const handleSave = async () => {
    setSaving(true)
    // Mock save - replace with real API call
    setTimeout(() => {
      setSaving(false)
      alert('Post saved successfully!')
    }, 500)
  }

  return (
    <div className="bg-slate-950 min-h-screen flex">
      <AdminSidebar />
      <div className="flex-1 lg:ml-64 p-8">
        <div className="flex justify-between items-center mb-8">
          <h1 className="text-3xl font-bold text-white">Edit Post</h1>
          <div className="space-x-2">
            <Link href="/admin/cms/posts" className="px-4 py-2 bg-slate-700 text-white rounded hover:bg-slate-600">
              Back
            </Link>
            <button onClick={handleSave} disabled={saving} className="px-4 py-2 bg-blue-600 text-white rounded hover:bg-blue-700 disabled:opacity-50">
              {saving ? 'Saving...' : 'Save Post'}
            </button>
          </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          <div className="lg:col-span-2 space-y-6">
            <div className="bg-slate-900 p-6 rounded-lg">
              <label className="block text-sm font-medium text-gray-200 mb-2">Title</label>
              <input
                type="text"
                value={title}
                onChange={(e) => setTitle(e.target.value)}
                className="w-full px-4 py-2 bg-slate-800 border border-slate-700 rounded text-white focus:outline-none focus:border-blue-500"
              />
            </div>

            <div className="bg-slate-900 p-6 rounded-lg">
              <label className="block text-sm font-medium text-gray-200 mb-2">URL Slug</label>
              <input
                type="text"
                value={slug}
                onChange={(e) => setSlug(e.target.value)}
                className="w-full px-4 py-2 bg-slate-800 border border-slate-700 rounded text-white focus:outline-none focus:border-blue-500"
              />
            </div>

            <div className="bg-slate-900 p-6 rounded-lg">
              <label className="block text-sm font-medium text-gray-200 mb-2">Excerpt</label>
              <textarea
                value={excerpt}
                onChange={(e) => setExcerpt(e.target.value)}
                rows={3}
                className="w-full px-4 py-2 bg-slate-800 border border-slate-700 rounded text-white focus:outline-none focus:border-blue-500"
              />
            </div>

            <div className="bg-slate-900 p-6 rounded-lg">
              <label className="block text-sm font-medium text-gray-200 mb-2">Content</label>
              <textarea
                value={content}
                onChange={(e) => setContent(e.target.value)}
                rows={12}
                className="w-full px-4 py-2 bg-slate-800 border border-slate-700 rounded text-white focus:outline-none focus:border-blue-500 font-mono text-sm"
              />
            </div>
          </div>

          <div className="space-y-6">
            <div className="bg-slate-900 p-6 rounded-lg">
              <h3 className="text-lg font-semibold text-white mb-4">Publish Settings</h3>
              <label className="block text-sm font-medium text-gray-200 mb-2">Status</label>
              <select
                value={status}
                onChange={(e) => setStatus(e.target.value)}
                className="w-full px-4 py-2 bg-slate-800 border border-slate-700 rounded text-white focus:outline-none focus:border-blue-500"
              >
                <option value="draft">Draft</option>
                <option value="published">Published</option>
                <option value="scheduled">Scheduled</option>
              </select>
            </div>

            <div className="bg-slate-900 p-6 rounded-lg">
              <h3 className="text-lg font-semibold text-white mb-4">Featured Image</h3>
              <div className="border-2 border-dashed border-slate-700 rounded p-6 text-center">
                <p className="text-gray-400 text-sm">Drag and drop or click to upload</p>
              </div>
            </div>

            <div className="bg-slate-900 p-6 rounded-lg">
              <h3 className="text-lg font-semibold text-white mb-4">SEO</h3>
              <div className="space-y-3">
                <div>
                  <label className="block text-xs font-medium text-gray-300 mb-1">Meta Title</label>
                  <input type="text" placeholder="SEO title" className="w-full px-3 py-2 bg-slate-800 border border-slate-700 rounded text-white text-sm" />
                </div>
                <div>
                  <label className="block text-xs font-medium text-gray-300 mb-1">Meta Description</label>
                  <textarea rows={3} placeholder="SEO description" className="w-full px-3 py-2 bg-slate-800 border border-slate-700 rounded text-white text-sm" />
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}
