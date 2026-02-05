'use client'

import { useState } from 'react'
import { AdminSidebar } from '@/components/admin/admin-sidebar'

export default function CMSPages() {
  const [pages, setPages] = useState([
    {
      id: '1',
      title: 'Home',
      slug: 'home',
      status: 'published',
      date: '2026-01-01'
    },
    {
      id: '2',
      title: 'Privacy Policy',
      slug: 'privacy-policy',
      status: 'published',
      date: '2026-01-15'
    },
    {
      id: '3',
      title: 'Terms & Conditions',
      slug: 'terms-conditions',
      status: 'draft',
      date: '2026-02-01'
    }
  ])

  return (
    <div className="bg-slate-950 min-h-screen flex">
      <AdminSidebar />
      <div className="flex-1 lg:ml-64 p-8">
        <div className="flex justify-between items-center mb-8">
          <h1 className="text-3xl font-bold text-white">Pages</h1>
          <button className="px-4 py-2 bg-blue-600 text-white rounded hover:bg-blue-700">
            Create Page
          </button>
        </div>

        <div className="bg-slate-900 rounded-lg overflow-hidden">
          <table className="w-full">
            <thead className="bg-slate-800">
              <tr>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-300 uppercase">Title</th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-300 uppercase">Slug</th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-300 uppercase">Status</th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-300 uppercase">Date</th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-300 uppercase">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-700">
              {pages.map((page) => (
                <tr key={page.id} className="hover:bg-slate-800">
                  <td className="px-6 py-4 text-sm text-gray-200">{page.title}</td>
                  <td className="px-6 py-4 text-sm text-gray-400">/{page.slug}</td>
                  <td className="px-6 py-4 text-sm">
                    <span className={`px-2 py-1 rounded text-xs font-semibold ${page.status === 'published' ? 'bg-green-900 text-green-200' : 'bg-yellow-900 text-yellow-200'}`}>
                      {page.status}
                    </span>
                  </td>
                  <td className="px-6 py-4 text-sm text-gray-400">{page.date}</td>
                  <td className="px-6 py-4 text-sm space-x-2">
                    <button className="text-blue-400 hover:text-blue-300">Edit</button>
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
