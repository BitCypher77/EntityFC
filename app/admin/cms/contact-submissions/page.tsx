'use client'

import { useState } from 'react'
import { AdminSidebar } from '@/components/admin/admin-sidebar'

export default function ContactSubmissionsAdmin() {
  const [submissions, setSubmissions] = useState([
    {
      id: '1',
      name: 'John Smith',
      email: 'john@example.com',
      subject: 'Product Question',
      message: 'I have a question about the authenticity of...',
      status: 'new',
      date: '2026-02-04 10:30 AM'
    },
    {
      id: '2',
      name: 'Lisa Anderson',
      email: 'lisa@example.com',
      subject: 'Order Issue',
      message: 'My order was supposed to arrive...',
      status: 'replied',
      date: '2026-02-03 3:15 PM'
    },
    {
      id: '3',
      name: 'Michael Brown',
      email: 'michael@example.com',
      subject: 'General Inquiry',
      message: 'Do you have styling services available?',
      status: 'in-progress',
      date: '2026-02-02 9:45 AM'
    }
  ])

  const updateStatus = (id: string, newStatus: string) => {
    setSubmissions(submissions.map(s => s.id === id ? {...s, status: newStatus} : s))
  }

  return (
    <div className="bg-slate-950 min-h-screen flex">
      <AdminSidebar />
      <div className="flex-1 lg:ml-64 p-8">
        <h1 className="text-3xl font-bold text-white mb-8">Contact Submissions</h1>

        <div className="space-y-4">
          {submissions.map((submission) => (
            <div key={submission.id} className="bg-slate-900 p-6 rounded-lg border border-slate-700 hover:border-blue-500">
              <div className="flex justify-between items-start mb-3">
                <div>
                  <h3 className="text-lg font-semibold text-white">{submission.name}</h3>
                  <p className="text-sm text-gray-400">{submission.email}</p>
                </div>
                <select
                  value={submission.status}
                  onChange={(e) => updateStatus(submission.id, e.target.value)}
                  className={`px-3 py-1 rounded text-xs font-semibold border-0 cursor-pointer ${
                    submission.status === 'new' ? 'bg-red-900 text-red-200' :
                    submission.status === 'in-progress' ? 'bg-yellow-900 text-yellow-200' :
                    'bg-green-900 text-green-200'
                  }`}
                >
                  <option value="new">New</option>
                  <option value="in-progress">In Progress</option>
                  <option value="replied">Replied</option>
                  <option value="resolved">Resolved</option>
                </select>
              </div>
              <div className="mb-3">
                <p className="text-sm font-medium text-gray-300 mb-1">{submission.subject}</p>
                <p className="text-gray-400 text-sm line-clamp-2">{submission.message}</p>
              </div>
              <div className="flex justify-between items-center text-xs text-gray-500">
                <span>{submission.date}</span>
                <button className="text-blue-400 hover:text-blue-300">View Details →</button>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  )
}
