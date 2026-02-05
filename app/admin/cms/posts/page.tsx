'use client'

import { useState, useEffect } from 'react'
import { AdminSidebar } from '@/components/admin/admin-sidebar'
import Link from 'next/link'

export default function CMSPosts() {
  const [posts, setPosts] = useState<any[]>([])
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    // Mock data - replace with real API call
    setPosts([
      {
        id: '1',
        title: 'Spring Fashion Trends 2026',
        slug: 'spring-fashion-trends-2026',
        author: 'Admin',
        status: 'published',
        date: '2026-02-04',
        views: 1250
      },
      {
        id: '2',
        title: 'How to Authenticate Designer Bags',
        slug: 'authenticate-designer-bags',
        author: 'Admin',
        status: 'draft',
        date: '2026-02-03',
        views: 0
      }
    ])
    setLoading(false)
  }, [])

  return (
    <div className="bg-slate-950 min-h-screen flex">
      <AdminSidebar />
      <div className="flex-1 lg:ml-64 p-8">
        <div className="flex justify-between items-center mb-8">
          <h1 className="text-3xl font-bold text-white">Blog Posts</h1>
          <Link href="/admin/cms/posts/new" className="px-4 py-2 bg-blue-600 text-white rounded hover:bg-blue-700">
            Create Post
          </Link>
        </div>

        <div className="bg-slate-900 rounded-lg overflow-hidden">
          <table className="w-full">
            <thead className="bg-slate-800">
              <tr>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-300 uppercase">Title</th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-300 uppercase">Author</th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-300 uppercase">Status</th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-300 uppercase">Date</th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-300 uppercase">Views</th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-300 uppercase">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-700">
              {posts.map((post) => (
                <tr key={post.id} className="hover:bg-slate-800">
                  <td className="px-6 py-4 text-sm text-gray-200">{post.title}</td>
                  <td className="px-6 py-4 text-sm text-gray-400">{post.author}</td>
                  <td className="px-6 py-4 text-sm">
                    <span className={`px-2 py-1 rounded text-xs font-semibold ${post.status === 'published' ? 'bg-green-900 text-green-200' : 'bg-yellow-900 text-yellow-200'}`}>
                      {post.status}
                    </span>
                  </td>
                  <td className="px-6 py-4 text-sm text-gray-400">{post.date}</td>
                  <td className="px-6 py-4 text-sm text-gray-400">{post.views}</td>
                  <td className="px-6 py-4 text-sm space-x-2">
                    <Link href={`/admin/cms/posts/${post.id}`} className="text-blue-400 hover:text-blue-300">Edit</Link>
                    <button className="text-red-400 hover:text-red-300">Delete</button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  )
}
