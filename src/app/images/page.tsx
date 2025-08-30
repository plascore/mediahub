'use client'

import { useState } from 'react'
import { Image, Upload, Search } from 'lucide-react'
import { UploadModal } from '@/components/UploadModal'
import { useAuth } from '@/lib/auth'

export default function ImagesPage() {
  const { user } = useAuth()
  const [showUploadModal, setShowUploadModal] = useState(false)

  return (
    <>
      <div className="container mx-auto px-4 py-8">
        <div className="flex items-center justify-between mb-8">
          <div>
            <h1 className="text-3xl font-bold mb-2">Images</h1>
            <p className="text-gray-600 dark:text-gray-300">
              Organize your photos and artwork with tags and descriptions
            </p>
          </div>
          {user && (
            <button 
              onClick={() => setShowUploadModal(true)}
              className="flex items-center space-x-2 px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors"
            >
              <Upload className="w-5 h-5" />
              <span>Upload Images</span>
            </button>
          )}
        </div>

        {/* Search and Filters */}
        <div className="mb-8">
          <div className="flex items-center space-x-4">
            <div className="flex-1 relative">
              <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 w-5 h-5" />
              <input
                type="text"
                placeholder="Search images by name or tags..."
                className="w-full pl-10 pr-4 py-2 border border-gray-300 dark:border-gray-600 rounded-lg bg-white dark:bg-gray-800 text-gray-900 dark:text-white focus:ring-2 focus:ring-blue-500 focus:border-transparent"
              />
            </div>
            <select className="px-4 py-2 border border-gray-300 dark:border-gray-600 rounded-lg bg-white dark:bg-gray-800 text-gray-900 dark:text-white focus:ring-2 focus:ring-blue-500 focus:border-transparent">
              <option value="newest">Newest First</option>
              <option value="oldest">Oldest First</option>
              <option value="name">Name A-Z</option>
              <option value="random">Random</option>
            </select>
          </div>
        </div>

        {/* Placeholder Grid */}
        <div className="text-center py-16">
          <div className="w-24 h-24 mx-auto mb-4 bg-gray-200 dark:bg-gray-700 rounded-lg flex items-center justify-center">
            <Image className="w-12 h-12 text-gray-400" />
          </div>
          <h3 className="text-xl font-semibold mb-2">No images yet</h3>
          <p className="text-gray-600 dark:text-gray-300 mb-6">
            Start building your image collection by uploading your first image
          </p>
          {user ? (
            <button 
              onClick={() => setShowUploadModal(true)}
              className="px-6 py-3 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors"
            >
              Upload Your First Image
            </button>
          ) : (
            <p className="text-gray-500 dark:text-gray-400">
              Sign in to start uploading images
            </p>
          )}
        </div>
      </div>

      <UploadModal
        isOpen={showUploadModal}
        onClose={() => setShowUploadModal(false)}
        mediaType="image"
      />
    </>
  )
}
