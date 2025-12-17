'use client'

import { useState, useEffect, useRef } from 'react'
import { Home, Search, Library, Heart, Play, Pause, SkipBack, SkipForward, Volume2, Repeat, Shuffle, Plus, Clock, Crown } from 'lucide-react'

interface Track {
  id: string
  name: string
  artist: string
  album: string
  duration: string
  cover: string
  preview?: string
}

interface Playlist {
  id: string
  name: string
  cover: string
  description: string
}

export default function NeoSound() {
  const [activeTab, setActiveTab] = useState('home')
  const [currentTrack, setCurrentTrack] = useState<Track | null>(null)
  const [isPlaying, setIsPlaying] = useState(false)
  const [progress, setProgress] = useState(0)
  const [volume, setVolume] = useState(70)
  const [showPremium, setShowPremium] = useState(false)
  const audioRef = useRef<HTMLAudioElement | null>(null)

  const featuredPlaylists: Playlist[] = [
    { id: '1', name: 'Today\'s Top Hits', cover: 'https://i.scdn.co/image/ab67706f00000002724554ed6bed6f051d9b0bfc', description: 'The hottest tracks right now' },
    { id: '2', name: 'RapCaviar', cover: 'https://i.scdn.co/image/ab67706f000000029c7e1d4b5e6f7b1f71b7c9e8', description: 'New music from Kendrick and more' },
    { id: '3', name: 'Rock Classics', cover: 'https://i.scdn.co/image/ab67706f00000002fe6d8d1019d5b302213e3730', description: 'Rock legends & epic songs' },
    { id: '4', name: 'Chill Vibes', cover: 'https://i.scdn.co/image/ab67706f000000028e9b5a2c1e1b2c3f4d5e6f7a', description: 'Kick back to relaxing tunes' },
    { id: '5', name: 'Bollywood Hits', cover: 'https://i.scdn.co/image/ab67706f00000002a6f7e1b2c3d4e5f6a7b8c9d0', description: 'Top Hindi songs' },
    { id: '6', name: 'Workout Beats', cover: 'https://i.scdn.co/image/ab67706f00000002b1c2d3e4f5a6b7c8d9e0f1a2', description: 'Get pumped up' },
  ]

  const recentlyPlayed: Track[] = [
    { id: '1', name: 'Blinding Lights', artist: 'The Weeknd', album: 'After Hours', duration: '3:20', cover: 'https://i.scdn.co/image/ab67616d00001e028863bc11d2aa12b54f5aeb36' },
    { id: '2', name: 'Shape of You', artist: 'Ed Sheeran', album: '÷', duration: '3:53', cover: 'https://i.scdn.co/image/ab67616d00001e02ba5db46f4b838ef6027e6f96' },
    { id: '3', name: 'Levitating', artist: 'Dua Lipa', album: 'Future Nostalgia', duration: '3:23', cover: 'https://i.scdn.co/image/ab67616d00001e02ef5c4f7e7e7f7e7e7e7e7e7e' },
    { id: '4', name: 'Peaches', artist: 'Justin Bieber', album: 'Justice', duration: '3:18', cover: 'https://i.scdn.co/image/ab67616d00001e02e6f7e1b2c3d4e5f6a7b8c9d0' },
    { id: '5', name: 'Stay', artist: 'The Kid LAROI, Justin Bieber', album: 'Stay', duration: '2:21', cover: 'https://i.scdn.co/image/ab67616d00001e02a6f7e1b2c3d4e5f6a7b8c9d0' },
  ]

  const topCharts: Track[] = [
    { id: '6', name: 'Anti-Hero', artist: 'Taylor Swift', album: 'Midnights', duration: '3:20', cover: 'https://i.scdn.co/image/ab67616d00001e02bb54dde68cd23e2a268ae0f5' },
    { id: '7', name: 'As It Was', artist: 'Harry Styles', album: 'Harry\'s House', duration: '2:47', cover: 'https://i.scdn.co/image/ab67616d00001e029e8f0b3e1e1e1e1e1e1e1e1e' },
    { id: '8', name: 'Heat Waves', artist: 'Glass Animals', album: 'Dreamland', duration: '3:58', cover: 'https://i.scdn.co/image/ab67616d00001e029e1cfc5c4d8d2c5b2e7f1e9e' },
    { id: '9', name: 'Starboy', artist: 'The Weeknd', album: 'Starboy', duration: '3:50', cover: 'https://i.scdn.co/image/ab67616d00001e024718e2b124f79258be7bc452' },
    { id: '10', name: 'Sunflower', artist: 'Post Malone, Swae Lee', album: 'Spider-Man: Into the Spider-Verse', duration: '2:38', cover: 'https://i.scdn.co/image/ab67616d00001e029e1cfc5c5f8d2c5b2e7f1e9e' },
  ]

  useEffect(() => {
    if (audioRef.current) {
      audioRef.current.volume = volume / 100
    }
  }, [volume])

  useEffect(() => {
    const audio = audioRef.current
    if (!audio) return

    const updateProgress = () => {
      if (audio.duration) {
        setProgress((audio.currentTime / audio.duration) * 100)
      }
    }

    const handleEnded = () => {
      setIsPlaying(false)
      setProgress(0)
    }

    audio.addEventListener('timeupdate', updateProgress)
    audio.addEventListener('ended', handleEnded)

    return () => {
      audio.removeEventListener('timeupdate', updateProgress)
      audio.removeEventListener('ended', handleEnded)
    }
  }, [currentTrack])

  const playTrack = (track: Track) => {
    setCurrentTrack(track)
    setIsPlaying(true)
  }

  const togglePlay = () => {
    if (audioRef.current) {
      if (isPlaying) {
        audioRef.current.pause()
      } else {
        audioRef.current.play()
      }
      setIsPlaying(!isPlaying)
    }
  }

  const handleProgressChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const newProgress = parseFloat(e.target.value)
    setProgress(newProgress)
    if (audioRef.current && audioRef.current.duration) {
      audioRef.current.currentTime = (newProgress / 100) * audioRef.current.duration
    }
  }

  return (
    <div className="h-screen flex flex-col bg-neo-darker overflow-hidden">
      {showPremium && (
        <div className="fixed inset-0 bg-black bg-opacity-80 z-50 flex items-center justify-center p-4">
          <div className="bg-gradient-to-br from-purple-600 to-blue-600 rounded-3xl p-8 max-w-md w-full relative">
            <button
              onClick={() => setShowPremium(false)}
              className="absolute top-4 right-4 text-white text-2xl"
            >
              ×
            </button>
            <div className="text-center">
              <Crown className="w-16 h-16 mx-auto mb-4 text-yellow-300" />
              <h2 className="text-3xl font-bold mb-2">NeoSound Pro</h2>
              <p className="text-white/90 mb-6">Unlock unlimited music</p>

              <div className="bg-white/10 backdrop-blur rounded-2xl p-6 mb-6">
                <div className="text-5xl font-bold mb-2">₹250</div>
                <div className="text-white/80">per month</div>
              </div>

              <div className="space-y-3 mb-8 text-left">
                <div className="flex items-center gap-3">
                  <div className="w-6 h-6 rounded-full bg-green-400 flex items-center justify-center">✓</div>
                  <span>Ad-free music listening</span>
                </div>
                <div className="flex items-center gap-3">
                  <div className="w-6 h-6 rounded-full bg-green-400 flex items-center justify-center">✓</div>
                  <span>Offline playback</span>
                </div>
                <div className="flex items-center gap-3">
                  <div className="w-6 h-6 rounded-full bg-green-400 flex items-center justify-center">✓</div>
                  <span>Unlimited skips</span>
                </div>
                <div className="flex items-center gap-3">
                  <div className="w-6 h-6 rounded-full bg-green-400 flex items-center justify-center">✓</div>
                  <span>High quality audio</span>
                </div>
              </div>

              <button className="w-full bg-white text-purple-600 py-4 rounded-full font-bold text-lg hover:scale-105 transition">
                Get NeoSound Pro
              </button>
              <p className="text-sm text-white/70 mt-4">Cancel anytime</p>
            </div>
          </div>
        </div>
      )}

      <div className="flex-1 overflow-y-auto pb-32">
        <div className="p-4">
          <div className="flex items-center justify-between mb-6">
            <h1 className="text-2xl font-bold">NeoSound</h1>
            <button
              onClick={() => setShowPremium(true)}
              className="flex items-center gap-2 bg-gradient-to-r from-purple-500 to-pink-500 px-4 py-2 rounded-full font-semibold text-sm hover:scale-105 transition"
            >
              <Crown className="w-4 h-4" />
              Get Pro
            </button>
          </div>

          {activeTab === 'home' && (
            <div className="space-y-8">
              <section>
                <h2 className="text-xl font-bold mb-4">Featured Playlists</h2>
                <div className="grid grid-cols-2 gap-4">
                  {featuredPlaylists.map(playlist => (
                    <div key={playlist.id} className="bg-neo-gray rounded-lg p-3 card-hover cursor-pointer">
                      <div className="aspect-square bg-neo-light rounded-md mb-3 overflow-hidden">
                        <div className="w-full h-full bg-gradient-to-br from-purple-500 to-pink-500 flex items-center justify-center text-4xl">
                          🎵
                        </div>
                      </div>
                      <h3 className="font-semibold text-sm mb-1 truncate">{playlist.name}</h3>
                      <p className="text-xs text-gray-400 line-clamp-2">{playlist.description}</p>
                    </div>
                  ))}
                </div>
              </section>

              <section>
                <h2 className="text-xl font-bold mb-4">Recently Played</h2>
                <div className="space-y-2">
                  {recentlyPlayed.map((track, idx) => (
                    <div
                      key={track.id}
                      onClick={() => playTrack(track)}
                      className="flex items-center gap-3 p-2 rounded-lg track-row cursor-pointer"
                    >
                      <div className="w-12 h-12 bg-neo-light rounded flex items-center justify-center flex-shrink-0">
                        <span className="text-lg">🎵</span>
                      </div>
                      <div className="flex-1 min-w-0">
                        <div className="font-semibold text-sm truncate">{track.name}</div>
                        <div className="text-xs text-gray-400 truncate">{track.artist}</div>
                      </div>
                      <Play className="w-8 h-8 text-neo-accent flex-shrink-0" />
                    </div>
                  ))}
                </div>
              </section>

              <section>
                <h2 className="text-xl font-bold mb-4">Top Charts</h2>
                <div className="space-y-2">
                  {topCharts.map((track, idx) => (
                    <div
                      key={track.id}
                      onClick={() => playTrack(track)}
                      className="flex items-center gap-3 p-2 rounded-lg track-row cursor-pointer"
                    >
                      <div className="w-8 text-gray-400 font-bold flex-shrink-0">{idx + 1}</div>
                      <div className="w-12 h-12 bg-neo-light rounded flex items-center justify-center flex-shrink-0">
                        <span className="text-lg">🎵</span>
                      </div>
                      <div className="flex-1 min-w-0">
                        <div className="font-semibold text-sm truncate">{track.name}</div>
                        <div className="text-xs text-gray-400 truncate">{track.artist}</div>
                      </div>
                      <div className="text-xs text-gray-400 flex-shrink-0">{track.duration}</div>
                    </div>
                  ))}
                </div>
              </section>
            </div>
          )}

          {activeTab === 'search' && (
            <div className="space-y-6">
              <div className="relative">
                <Search className="absolute left-3 top-3 w-5 h-5 text-gray-400" />
                <input
                  type="text"
                  placeholder="What do you want to listen to?"
                  className="w-full bg-neo-gray rounded-full py-3 pl-12 pr-4 outline-none focus:ring-2 focus:ring-neo-accent"
                />
              </div>
              <div>
                <h2 className="text-xl font-bold mb-4">Browse All</h2>
                <div className="grid grid-cols-2 gap-4">
                  {['Pop', 'Hip-Hop', 'Rock', 'Electronic', 'Classical', 'Jazz', 'Bollywood', 'Indie'].map(genre => (
                    <div key={genre} className="aspect-square bg-gradient-to-br from-purple-500 to-pink-500 rounded-lg p-4 cursor-pointer card-hover relative overflow-hidden">
                      <h3 className="font-bold text-lg">{genre}</h3>
                      <div className="absolute bottom-0 right-0 transform rotate-12 translate-x-2 translate-y-2 text-6xl opacity-50">
                        🎵
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          )}

          {activeTab === 'library' && (
            <div className="space-y-6">
              <h2 className="text-2xl font-bold">Your Library</h2>
              <div className="space-y-4">
                <div className="flex items-center gap-4 p-4 bg-neo-gray rounded-lg cursor-pointer card-hover">
                  <div className="w-16 h-16 bg-gradient-to-br from-purple-500 to-pink-500 rounded flex items-center justify-center">
                    <Heart className="w-8 h-8" />
                  </div>
                  <div>
                    <h3 className="font-bold">Liked Songs</h3>
                    <p className="text-sm text-gray-400">42 songs</p>
                  </div>
                </div>

                {featuredPlaylists.slice(0, 3).map(playlist => (
                  <div key={playlist.id} className="flex items-center gap-4 p-4 bg-neo-gray rounded-lg cursor-pointer card-hover">
                    <div className="w-16 h-16 bg-neo-light rounded overflow-hidden flex items-center justify-center">
                      <span className="text-3xl">🎵</span>
                    </div>
                    <div className="flex-1">
                      <h3 className="font-bold">{playlist.name}</h3>
                      <p className="text-sm text-gray-400">Playlist • 30 songs</p>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}
        </div>
      </div>

      {currentTrack && (
        <div className="fixed bottom-16 left-0 right-0 bg-neo-gray border-t border-neo-light p-4">
          <div className="flex items-center gap-3 mb-3">
            <div className="w-12 h-12 bg-neo-light rounded flex items-center justify-center flex-shrink-0">
              <span className="text-lg">🎵</span>
            </div>
            <div className="flex-1 min-w-0">
              <div className="font-semibold text-sm truncate">{currentTrack.name}</div>
              <div className="text-xs text-gray-400 truncate">{currentTrack.artist}</div>
            </div>
            <Heart className="w-5 h-5 text-gray-400 flex-shrink-0" />
          </div>

          <div className="mb-3">
            <input
              type="range"
              min="0"
              max="100"
              value={progress}
              onChange={handleProgressChange}
              className="w-full"
            />
          </div>

          <div className="flex items-center justify-between">
            <Shuffle className="w-5 h-5 text-gray-400" />
            <div className="flex items-center gap-6">
              <SkipBack className="w-6 h-6" />
              <button
                onClick={togglePlay}
                className="w-12 h-12 rounded-full bg-white flex items-center justify-center hover:scale-110 transition"
              >
                {isPlaying ? (
                  <Pause className="w-6 h-6 text-black" />
                ) : (
                  <Play className="w-6 h-6 text-black ml-1" />
                )}
              </button>
              <SkipForward className="w-6 h-6" />
            </div>
            <Repeat className="w-5 h-5 text-gray-400" />
          </div>
        </div>
      )}

      <nav className="fixed bottom-0 left-0 right-0 bg-neo-darker border-t border-neo-light">
        <div className="flex justify-around py-2">
          <button
            onClick={() => setActiveTab('home')}
            className={`flex flex-col items-center gap-1 p-2 ${activeTab === 'home' ? 'text-neo-accent' : 'text-gray-400'}`}
          >
            <Home className="w-6 h-6" />
            <span className="text-xs font-medium">Home</span>
          </button>
          <button
            onClick={() => setActiveTab('search')}
            className={`flex flex-col items-center gap-1 p-2 ${activeTab === 'search' ? 'text-neo-accent' : 'text-gray-400'}`}
          >
            <Search className="w-6 h-6" />
            <span className="text-xs font-medium">Search</span>
          </button>
          <button
            onClick={() => setActiveTab('library')}
            className={`flex flex-col items-center gap-1 p-2 ${activeTab === 'library' ? 'text-neo-accent' : 'text-gray-400'}`}
          >
            <Library className="w-6 h-6" />
            <span className="text-xs font-medium">Library</span>
          </button>
        </div>
      </nav>

      <audio ref={audioRef} />
    </div>
  )
}
