'use client'

import Link from 'next/link'
import { useAuth } from '@/lib/auth'
import { 
  Image, 
  Video, 
  Music, 
  FileText, 
  Play, 
  Tag,
  Upload,
  User,
  Shield
} from 'lucide-react'

export default function HomePage() {
  const { user, loading } = useAuth()

  const mediaTypes = [
    {
      title: 'Images',
      description: 'Organize your photos and artwork',
      icon: Image,
      href: '/images',
      color: 'from-pink-500 to-rose-500'
    },
    {
      title: 'Videos',
      description: 'Your video collection and clips',
      icon: Video,
      href: '/videos',
      color: 'from-blue-500 to-cyan-500'
    },
    {
      title: 'Music',
      description: 'Audio tracks and albums',
      icon: Music,
      href: '/music',
      color: 'from-green-500 to-emerald-500'
    },
    {
      title: 'Text',
      description: 'Notes, stories, and documents',
      icon: FileText,
      href: '/text',
      color: 'from-purple-500 to-violet-500'
    },
    {
      title: 'Playlists',
      description: 'Curated collections of media',
      icon: Play,
      href: '/playlists',
      color: 'from-orange-500 to-red-500'
    },
    {
      title: 'Tags',
      description: 'Organize by mood and theme',
      icon: Tag,
      href: '/tags',
      color: 'from-indigo-500 to-blue-500'
    }
  ]

  if (loading) {
    return (
      <div className="flex items-center justify-center min-h-screen">
        <div className="text-center">
          <div className="w-16 h-16 border-4 border-blue-600 border-t-transparent rounded-full animate-spin mx-auto mb-4"></div>
          <p className="text-gray-600 dark:text-gray-400">Loading MediaHub...</p>
        </div>
      </div>
    )
  }

  if (!user) {
    return (
      <div className="container mx-auto px-4 py-8">
        <div className="text-center mb-12">
          <div className="w-24 h-24 mx-auto mb-6 bg-gradient-to-r from-blue-600 to-purple-600 rounded-full flex items-center justify-center">
            <Shield className="w-12 h-12 text-white" />
          </div>
          <h1 className="text-4xl font-bold mb-4">
            Welcome to MediaHub
          </h1>
          <p className="text-xl text-gray-600 dark:text-gray-300 max-w-2xl mx-auto mb-8">
            Your personal media library to collect, organize, and play all the media you love.
            Tag everything by mood and theme, create playlists, and enjoy seamless playback.
          </p>
          <div className="flex items-center justify-center space-x-4">
            <button className="px-8 py-3 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors">
              Sign In
            </button>
            <button className="px-8 py-3 border border-gray-300 dark:border-gray-600 text-gray-700 dark:text-gray-300 rounded-lg hover:bg-gray-50 dark:hover:bg-gray-700 transition-colors">
              Create Account
            </button>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-12">
          <div className="text-center p-6">
            <div className="w-16 h-16 mx-auto mb-4 bg-gradient-to-r from-green-500 to-emerald-500 rounded-lg flex items-center justify-center">
              <Upload className="w-8 h-8 text-white" />
            </div>
            <h3 className="text-xl font-semibold mb-2">Upload & Organize</h3>
            <p className="text-gray-600 dark:text-gray-300">
              Upload your images, videos, music, and text files. Organize them with custom tags and descriptions.
            </p>
          </div>
          <div className="text-center p-6">
            <div className="w-16 h-16 mx-auto mb-4 bg-gradient-to-r from-purple-500 to-pink-500 rounded-lg flex items-center justify-center">
              <Play className="w-8 h-8 text-white" />
            </div>
            <h3 className="text-xl font-semibold mb-2">Create Playlists</h3>
            <p className="text-gray-600 dark:text-gray-300">
              Build curated playlists of your favorite videos and music. Mix and match different media types.
            </p>
          </div>
          <div className="text-center p-6">
            <div className="w-16 h-16 mx-auto mb-4 bg-gradient-to-r from-orange-500 to-red-500 rounded-lg flex items-center justify-center">
              <Tag className="w-8 h-8 text-white" />
            </div>
            <h3 className="text-xl font-semibold mb-2">Smart Tagging</h3>
            <p className="text-gray-600 dark:text-gray-300">
              Tag everything by mood, theme, or category. Find your media quickly with powerful search.
            </p>
          </div>
        </div>
      </div>
    )
  }

  return (
    <div className="container mx-auto px-4 py-8">
      <div className="text-center mb-12">
        <div className="flex items-center justify-center space-x-3 mb-6">
          <div className="w-12 h-12 bg-gradient-to-r from-blue-500 to-purple-500 rounded-full flex items-center justify-center">
            <User className="w-6 h-6 text-white" />
          </div>
          <h1 className="text-4xl font-bold">
            Welcome back, {user.email?.split('@')[0]}!
          </h1>
        </div>
        <p className="text-xl text-gray-600 dark:text-gray-300 max-w-2xl mx-auto">
          Ready to organize and enjoy your media collection? Start exploring or upload something new.
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 mb-12">
        {mediaTypes.map((type) => {
          const Icon = type.icon
          return (
            <Link
              key={type.href}
              href={type.href}
              className="group block p-6 rounded-xl border border-gray-200 dark:border-gray-700 hover:border-gray-300 dark:hover:border-gray-600 transition-all duration-200 hover:shadow-lg"
            >
              <div className={`w-12 h-12 rounded-lg bg-gradient-to-r ${type.color} flex items-center justify-center mb-4 group-hover:scale-110 transition-transform duration-200`}>
                <Icon className="w-6 h-6 text-white" />
              </div>
              <h3 className="text-xl font-semibold mb-2 group-hover:text-blue-600 dark:group-hover:text-blue-400 transition-colors">
                {type.title}
              </h3>
              <p className="text-gray-600 dark:text-gray-300">
                {type.description}
              </p>
            </Link>
          )
        })}
      </div>

      <div className="text-center">
        <div className="inline-flex items-center gap-2 px-6 py-3 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors">
          <Upload className="w-5 h-5" />
          <span>Start uploading your media</span>
        </div>
      </div>
    </div>
  )
}
