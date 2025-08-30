import { create } from 'zustand'
import { persist } from 'zustand/middleware'

export interface MediaItem {
  id: string
  title: string
  artist?: string
  album?: string
  artwork?: string
  duration: number
  type: 'audio' | 'video'
  filePath?: string
  externalUrl?: string
}

export interface PlayerState {
  // Current playback
  currentItem: MediaItem | null
  isPlaying: boolean
  currentTime: number
  duration: number
  volume: number
  isMuted: boolean
  
  // Queue management
  queue: MediaItem[]
  currentIndex: number
  repeat: 'none' | 'one' | 'all'
  shuffle: boolean
  shuffledQueue: MediaItem[]
  
  // Actions
  setCurrentItem: (item: MediaItem | null) => void
  setIsPlaying: (playing: boolean) => void
  setCurrentTime: (time: number) => void
  setDuration: (duration: number) => void
  setVolume: (volume: number) => void
  setIsMuted: (muted: boolean) => void
  
  // Queue actions
  setQueue: (items: MediaItem[]) => void
  addToQueue: (item: MediaItem) => void
  removeFromQueue: (index: number) => void
  clearQueue: () => void
  next: () => void
  previous: () => void
  setRepeat: (repeat: 'none' | 'one' | 'all') => void
  setShuffle: (shuffle: boolean) => void
  
  // Playlist actions
  playPlaylist: (items: MediaItem[], startIndex?: number) => void
}

export const usePlayerStore = create<PlayerState>()(
  persist(
    (set, get) => ({
      // Initial state
      currentItem: null,
      isPlaying: false,
      currentTime: 0,
      duration: 0,
      volume: 1,
      isMuted: false,
      
      queue: [],
      currentIndex: 0,
      repeat: 'none',
      shuffle: false,
      shuffledQueue: [],
      
      // Basic setters
      setCurrentItem: (item) => set({ currentItem: item }),
      setIsPlaying: (playing) => set({ isPlaying: playing }),
      setCurrentTime: (time) => set({ currentTime: time }),
      setDuration: (duration) => set({ duration }),
      setVolume: (volume) => set({ volume }),
      setIsMuted: (muted) => set({ isMuted: muted }),
      
      // Queue management
      setQueue: (items) => {
        const shuffled = get().shuffle ? [...items].sort(() => Math.random() - 0.5) : items
        set({ 
          queue: items, 
          shuffledQueue: shuffled,
          currentIndex: 0 
        })
      },
      
      addToQueue: (item) => {
        const { queue } = get()
        set({ queue: [...queue, item] })
      },
      
      removeFromQueue: (index) => {
        const { queue, currentIndex } = get()
        const newQueue = queue.filter((_, i) => i !== index)
        const newIndex = index < currentIndex ? currentIndex - 1 : currentIndex
        set({ 
          queue: newQueue, 
          currentIndex: Math.min(newIndex, newQueue.length - 1) 
        })
      },
      
      clearQueue: () => set({ queue: [], currentIndex: 0, currentItem: null }),
      
      next: () => {
        const { queue, currentIndex, repeat, shuffle, shuffledQueue } = get()
        if (queue.length === 0) return
        
        let nextIndex = currentIndex + 1
        
        if (nextIndex >= queue.length) {
          if (repeat === 'all') {
            nextIndex = 0
          } else {
            // End of queue
            set({ isPlaying: false, currentIndex: 0 })
            return
          }
        }
        
        const nextItem = shuffle ? shuffledQueue[nextIndex] : queue[nextIndex]
        set({ 
          currentIndex: nextIndex, 
          currentItem: nextItem,
          currentTime: 0 
        })
      },
      
      previous: () => {
        const { queue, currentIndex, shuffle, shuffledQueue } = get()
        if (queue.length === 0) return
        
        let prevIndex = currentIndex - 1
        
        if (prevIndex < 0) {
          prevIndex = queue.length - 1
        }
        
        const prevItem = shuffle ? shuffledQueue[prevIndex] : queue[prevIndex]
        set({ 
          currentIndex: prevIndex, 
          currentItem: prevItem,
          currentTime: 0 
        })
      },
      
      setRepeat: (repeat) => set({ repeat }),
      setShuffle: (shuffle) => {
        const { queue } = get()
        const shuffled = shuffle ? [...queue].sort(() => Math.random() - 0.5) : queue
        set({ shuffle, shuffledQueue: shuffled })
      },
      
      // Playlist actions
      playPlaylist: (items, startIndex = 0) => {
        const shuffled = get().shuffle ? [...items].sort(() => Math.random() - 0.5) : items
        set({ 
          queue: items, 
          shuffledQueue: shuffled,
          currentIndex: startIndex,
          currentItem: shuffled[startIndex] || items[startIndex],
          isPlaying: true,
          currentTime: 0
        })
      },
    }),
    {
      name: 'mediahub-player',
      partialize: (state) => ({
        volume: state.volume,
        repeat: state.repeat,
        shuffle: state.shuffle,
      }),
    }
  )
)
