/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState, useEffect } from 'react';
import { 
  Film, 
  Lock, 
  LogOut, 
  Plus, 
  Trash2, 
  Play, 
  Download, 
  Search, 
  ChevronLeft, 
  CheckCircle, 
  Instagram, 
  Mail,
  Shield,
  Copyright,
  User,
  X
} from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';

// --- Types ---
interface Movie {
  title: string;
  image: string;
  description: string;
  category: string;
  trailer: string;
  download: string;
}

type Page = 'home' | 'admin' | 'dashboard' | 'movie-detail' | 'profile' | 'privacy' | 'copyright';

// --- Components ---

interface MovieCardProps {
  movie: Movie;
  index: number;
  onNavigate: (page: Page, index: number | null) => void;
  onShowTrailer: (url: string) => void;
}

const MovieCard: React.FC<MovieCardProps> = ({ movie, index, onNavigate, onShowTrailer }) => (
  <motion.div 
    layout
    initial={{ opacity: 0, y: 20 }}
    animate={{ opacity: 1, y: 0 }}
    className="bg-white rounded-2xl overflow-hidden shadow-md hover:shadow-xl transition-all group"
  >
    <div className="relative aspect-[3/4] overflow-hidden cursor-pointer" onClick={() => onNavigate('movie-detail', index)}>
      <img 
        src={movie.image} 
        alt={movie.title} 
        className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
        referrerPolicy="no-referrer"
      />
      <div className="absolute inset-0 bg-black/40 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center">
        <Play className="w-12 h-12 text-white fill-white" />
      </div>
    </div>
    <div className="p-4">
      <h3 className="font-bold text-lg mb-3 line-clamp-1">{movie.title}</h3>
      <div className="flex gap-2">
        <button 
          onClick={() => onShowTrailer(movie.trailer)}
          className="flex-1 bg-zinc-100 hover:bg-zinc-200 text-zinc-900 py-2 rounded-lg text-sm font-semibold flex items-center justify-center gap-2 transition-colors"
        >
          <Play className="w-4 h-4" /> Trailer
        </button>
        <a 
          href={movie.download} 
          target="_blank" 
          rel="noopener noreferrer"
          className="flex-1 bg-zinc-900 hover:bg-zinc-800 text-white py-2 rounded-lg text-sm font-semibold flex items-center justify-center gap-2 transition-colors"
        >
          <Download className="w-4 h-4" /> Download
        </a>
      </div>
    </div>
  </motion.div>
);

export default function App() {
  const [currentPage, setCurrentPage] = useState<Page>('home');
  const [selectedMovieIndex, setSelectedMovieIndex] = useState<number | null>(null);
  const [movies, setMovies] = useState<Movie[]>([]);
  const [isAdminLoggedIn, setIsAdminLoggedIn] = useState(false);
  const [searchQuery, setSearchQuery] = useState('');
  const [categoryFilter, setCategoryFilter] = useState('all');
  const [showTrailer, setShowTrailer] = useState<string | null>(null);

  // --- Initialization ---
  useEffect(() => {
    const savedMovies = localStorage.getItem('movies');
    if (savedMovies) {
      setMovies(JSON.parse(savedMovies));
    }
    const adminStatus = localStorage.getItem('adminLoggedIn');
    if (adminStatus === 'true') {
      setIsAdminLoggedIn(true);
    }
  }, []);

  const saveMovies = (newMovies: Movie[]) => {
    setMovies(newMovies);
    localStorage.setItem('movies', JSON.stringify(newMovies));
  };

  // --- Navigation ---
  const navigateTo = (page: Page, index: number | null = null) => {
    setCurrentPage(page);
    if (index !== null) {
      setSelectedMovieIndex(index);
    }
    window.scrollTo(0, 0);
  };

  // --- Admin Logic ---
  const handleAdminLogin = (password: string) => {
    if (password === "RG") {
      setIsAdminLoggedIn(true);
      localStorage.setItem('adminLoggedIn', 'true');
      navigateTo('dashboard');
    } else {
      alert("Wrong Password");
    }
  };

  const handleLogout = () => {
    setIsAdminLoggedIn(false);
    localStorage.removeItem('adminLoggedIn');
    navigateTo('home');
  };

  const addMovie = (movie: Movie) => {
    const newMovies = [...movies, movie];
    saveMovies(newMovies);
  };

  const deleteMovie = (index: number) => {
    const newMovies = movies.filter((_, i) => i !== index);
    saveMovies(newMovies);
  };

  // --- Filtering ---
  const filteredMovies = movies.filter(m => {
    const matchesSearch = m.title.toLowerCase().includes(searchQuery.toLowerCase());
    const matchesCategory = categoryFilter === 'all' || m.category === categoryFilter;
    return matchesSearch && matchesCategory;
  });

  // --- Components ---

  const Navbar = () => (
    <header className="bg-zinc-950 text-white py-4 px-6 flex justify-between items-center sticky top-0 z-50 shadow-lg">
      <div 
        className="text-xl font-bold flex items-center gap-2 cursor-pointer"
        onClick={() => navigateTo('home')}
      >
        <Film className="w-6 h-6 text-red-500" />
        <span>gauravyt_ Portal</span>
      </div>
      <div className="flex gap-4 items-center">
        <button 
          onClick={() => navigateTo(isAdminLoggedIn ? 'dashboard' : 'admin')}
          className="text-sm hover:text-red-400 transition-colors flex items-center gap-1"
        >
          {isAdminLoggedIn ? <Lock className="w-4 h-4" /> : <User className="w-4 h-4" />}
          {isAdminLoggedIn ? 'Dashboard' : 'Admin'}
        </button>
      </div>
    </header>
  );

  const Footer = () => (
    <footer className="bg-zinc-950 text-zinc-400 py-8 px-6 mt-auto">
      <div className="max-w-6xl mx-auto flex flex-col md:flex-row justify-between items-center gap-4">
        <div className="text-sm">© 2026 Gaurav. All Rights Reserved.</div>
        <div className="flex gap-6 text-sm">
          <button onClick={() => navigateTo('privacy')} className="hover:text-white transition-colors">Privacy Policy</button>
          <button onClick={() => navigateTo('copyright')} className="hover:text-white transition-colors">Copyright Policy</button>
          <button onClick={() => navigateTo('profile')} className="hover:text-white transition-colors">gauravyt_</button>
        </div>
      </div>
    </footer>
  );

  return (
    <div className="min-h-screen flex flex-col bg-zinc-50 font-sans text-zinc-900">
      <Navbar />

      <main className="flex-grow">
        <AnimatePresence mode="wait">
          {/* --- Home Page --- */}
          {currentPage === 'home' && (
            <motion.div 
              key="home"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className="max-w-7xl mx-auto p-6"
            >
              <div className="flex flex-col md:flex-row gap-4 mb-8 items-center justify-between">
                <div className="relative w-full md:max-w-md">
                  <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-zinc-400 w-5 h-5" />
                  <input 
                    type="text" 
                    placeholder="Search movies..." 
                    value={searchQuery}
                    onChange={(e) => setSearchQuery(e.target.value)}
                    className="w-full pl-10 pr-4 py-3 rounded-xl border border-zinc-200 focus:outline-none focus:ring-2 focus:ring-red-500/20 focus:border-red-500 transition-all bg-white shadow-sm"
                  />
                </div>
                <select 
                  value={categoryFilter}
                  onChange={(e) => setCategoryFilter(e.target.value)}
                  className="w-full md:w-48 px-4 py-3 rounded-xl border border-zinc-200 focus:outline-none focus:ring-2 focus:ring-red-500/20 focus:border-red-500 transition-all bg-white shadow-sm appearance-none cursor-pointer"
                >
                  <option value="all">All Categories</option>
                  <option value="Action">Action</option>
                  <option value="Comedy">Comedy</option>
                  <option value="Drama">Drama</option>
                </select>
              </div>

              {filteredMovies.length > 0 ? (
                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 xl:grid-cols-5 gap-6">
                  {filteredMovies.map((movie) => {
                    const originalIndex = movies.indexOf(movie);
                    return (
                      <MovieCard 
                        key={originalIndex} 
                        movie={movie} 
                        index={originalIndex} 
                        onNavigate={navigateTo}
                        onShowTrailer={setShowTrailer}
                      />
                    );
                  })}
                </div>
              ) : (
                <div className="text-center py-20">
                  <Film className="w-16 h-16 text-zinc-200 mx-auto mb-4" />
                  <h3 className="text-xl font-medium text-zinc-500">No movies found</h3>
                </div>
              )}
            </motion.div>
          )}

          {/* --- Admin Login --- */}
          {currentPage === 'admin' && (
            <motion.div 
              key="admin"
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.95 }}
              className="max-w-md mx-auto mt-20 p-8 bg-white rounded-3xl shadow-xl border border-zinc-100"
            >
              <div className="text-center mb-8">
                <div className="w-16 h-16 bg-zinc-900 rounded-2xl flex items-center justify-center mx-auto mb-4">
                  <Lock className="w-8 h-8 text-white" />
                </div>
                <h2 className="text-2xl font-bold">Admin Login</h2>
                <p className="text-zinc-500 mt-2">Enter your password to access the dashboard</p>
              </div>
              <form onSubmit={(e) => {
                e.preventDefault();
                const pass = (e.currentTarget.elements.namedItem('password') as HTMLInputElement).value;
                handleAdminLogin(pass);
              }}>
                <input 
                  type="password" 
                  name="password"
                  placeholder="Password" 
                  className="w-full px-4 py-3 rounded-xl border border-zinc-200 mb-4 focus:outline-none focus:ring-2 focus:ring-zinc-900/10 focus:border-zinc-900 transition-all"
                  required
                />
                <button 
                  type="submit"
                  className="w-full bg-zinc-900 hover:bg-zinc-800 text-white py-3 rounded-xl font-bold transition-all shadow-lg shadow-zinc-900/20"
                >
                  Login
                </button>
              </form>
              <button 
                onClick={() => navigateTo('home')}
                className="w-full mt-4 text-zinc-500 hover:text-zinc-900 transition-colors text-sm font-medium"
              >
                Back to Home
              </button>
            </motion.div>
          )}

          {/* --- Dashboard --- */}
          {currentPage === 'dashboard' && (
            <motion.div 
              key="dashboard"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className="max-w-6xl mx-auto p-6"
            >
              <div className="flex justify-between items-center mb-8">
                <h2 className="text-3xl font-bold">Admin Dashboard</h2>
                <button 
                  onClick={handleLogout}
                  className="bg-red-50 text-red-600 hover:bg-red-100 px-4 py-2 rounded-xl font-bold flex items-center gap-2 transition-all"
                >
                  <LogOut className="w-4 h-4" /> Logout
                </button>
              </div>

              <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
                {/* Add Movie Form */}
                <div className="lg:col-span-1">
                  <div className="bg-white p-6 rounded-3xl shadow-md border border-zinc-100 sticky top-24">
                    <h3 className="text-xl font-bold mb-6 flex items-center gap-2">
                      <Plus className="w-5 h-5" /> Add New Movie
                    </h3>
                    <form onSubmit={(e) => {
                      e.preventDefault();
                      const form = e.currentTarget;
                      const movie: Movie = {
                        title: (form.elements.namedItem('title') as HTMLInputElement).value,
                        image: (form.elements.namedItem('image') as HTMLInputElement).value,
                        description: (form.elements.namedItem('description') as HTMLTextAreaElement).value,
                        category: (form.elements.namedItem('category') as HTMLSelectElement).value,
                        trailer: (form.elements.namedItem('trailer') as HTMLInputElement).value,
                        download: (form.elements.namedItem('download') as HTMLInputElement).value,
                      };
                      addMovie(movie);
                      form.reset();
                    }} className="space-y-4">
                      <input name="title" placeholder="Movie Title" className="w-full px-4 py-2 rounded-xl border border-zinc-200 focus:ring-2 focus:ring-zinc-900/10 focus:border-zinc-900 outline-none" required />
                      <input name="image" placeholder="Poster URL" className="w-full px-4 py-2 rounded-xl border border-zinc-200 focus:ring-2 focus:ring-zinc-900/10 focus:border-zinc-900 outline-none" required />
                      <textarea name="description" placeholder="Description" rows={3} className="w-full px-4 py-2 rounded-xl border border-zinc-200 focus:ring-2 focus:ring-zinc-900/10 focus:border-zinc-900 outline-none" required />
                      <select name="category" className="w-full px-4 py-2 rounded-xl border border-zinc-200 focus:ring-2 focus:ring-zinc-900/10 focus:border-zinc-900 outline-none" required>
                        <option value="Action">Action</option>
                        <option value="Comedy">Comedy</option>
                        <option value="Drama">Drama</option>
                      </select>
                      <input name="trailer" placeholder="YouTube Embed URL (e.g. https://www.youtube.com/embed/...)" className="w-full px-4 py-2 rounded-xl border border-zinc-200 focus:ring-2 focus:ring-zinc-900/10 focus:border-zinc-900 outline-none" required />
                      <input name="download" placeholder="Download Link" className="w-full px-4 py-2 rounded-xl border border-zinc-200 focus:ring-2 focus:ring-zinc-900/10 focus:border-zinc-900 outline-none" required />
                      <button type="submit" className="w-full bg-zinc-900 text-white py-3 rounded-xl font-bold hover:bg-zinc-800 transition-all">Add Movie</button>
                    </form>
                  </div>
                </div>

                {/* Movie List Management */}
                <div className="lg:col-span-2">
                  <div className="bg-white rounded-3xl shadow-md border border-zinc-100 overflow-hidden">
                    <div className="p-6 border-b border-zinc-100">
                      <h3 className="text-xl font-bold">Manage Movies ({movies.length})</h3>
                    </div>
                    <div className="divide-y divide-zinc-100">
                      {movies.length > 0 ? movies.map((m, i) => (
                        <div key={i} className="p-4 flex items-center justify-between hover:bg-zinc-50 transition-colors">
                          <div className="flex items-center gap-4">
                            <img src={m.image} alt="" className="w-12 h-16 object-cover rounded-lg shadow-sm" referrerPolicy="no-referrer" />
                            <div>
                              <h4 className="font-bold">{m.title}</h4>
                              <span className="text-xs px-2 py-1 bg-zinc-100 rounded-full text-zinc-500">{m.category}</span>
                            </div>
                          </div>
                          <button 
                            onClick={() => deleteMovie(i)}
                            className="p-2 text-red-500 hover:bg-red-50 rounded-lg transition-colors"
                          >
                            <Trash2 className="w-5 h-5" />
                          </button>
                        </div>
                      )) : (
                        <div className="p-12 text-center text-zinc-400">No movies added yet.</div>
                      )}
                    </div>
                  </div>
                </div>
              </div>
            </motion.div>
          )}

          {/* --- Movie Detail --- */}
          {currentPage === 'movie-detail' && selectedMovieIndex !== null && movies[selectedMovieIndex] && (
            <motion.div 
              key="detail"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: 20 }}
              className="max-w-6xl mx-auto p-6"
            >
              <button 
                onClick={() => navigateTo('home')}
                className="mb-6 flex items-center gap-2 text-zinc-500 hover:text-zinc-900 font-medium transition-colors"
              >
                <ChevronLeft className="w-5 h-5" /> Back to Movies
              </button>

              <div className="bg-white rounded-3xl shadow-xl border border-zinc-100 overflow-hidden flex flex-col md:flex-row">
                <div className="md:w-1/3 aspect-[3/4]">
                  <img 
                    src={movies[selectedMovieIndex].image} 
                    alt={movies[selectedMovieIndex].title} 
                    className="w-full h-full object-cover"
                    referrerPolicy="no-referrer"
                  />
                </div>
                <div className="md:w-2/3 p-8 md:p-12">
                  <div className="inline-block px-3 py-1 bg-zinc-900 text-white text-xs font-bold rounded-full mb-4">
                    {movies[selectedMovieIndex].category}
                  </div>
                  <h2 className="text-4xl font-bold mb-6">{movies[selectedMovieIndex].title}</h2>
                  <p className="text-zinc-600 text-lg leading-relaxed mb-8">
                    {movies[selectedMovieIndex].description}
                  </p>
                  
                  <div className="flex flex-wrap gap-4">
                    <button 
                      onClick={() => setShowTrailer(movies[selectedMovieIndex].trailer)}
                      className="bg-zinc-100 hover:bg-zinc-200 text-zinc-900 px-8 py-4 rounded-2xl font-bold flex items-center gap-3 transition-all"
                    >
                      <Play className="w-6 h-6" /> Watch Trailer
                    </button>
                    <a 
                      href={movies[selectedMovieIndex].download} 
                      target="_blank" 
                      rel="noopener noreferrer"
                      className="bg-zinc-900 hover:bg-zinc-800 text-white px-8 py-4 rounded-2xl font-bold flex items-center gap-3 transition-all shadow-lg shadow-zinc-900/20"
                    >
                      <Download className="w-6 h-6" /> Download Movie
                    </a>
                  </div>
                </div>
              </div>
            </motion.div>
          )}

          {/* --- Profile Page --- */}
          {currentPage === 'profile' && (
            <motion.div 
              key="profile"
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.9 }}
              className="max-w-md mx-auto mt-12 p-8 bg-white rounded-[2.5rem] shadow-2xl border border-zinc-100 text-center relative overflow-hidden"
            >
              <div className="absolute -top-4 -right-4 bg-red-500 text-white px-4 py-2 rounded-full text-xs font-bold shadow-lg rotate-12">
                60K+ Followers
              </div>
              
              <div className="w-32 h-32 rounded-full mx-auto mb-6 p-1 bg-gradient-to-tr from-red-500 to-orange-400 shadow-xl">
                <img 
                  src="https://gauravyt.carrd.co/assets/images/image01.jpg?v=95832efe" 
                  alt="Gaurav" 
                  className="w-full h-full object-cover rounded-full border-4 border-white"
                  referrerPolicy="no-referrer"
                />
              </div>

              <div className="flex items-center justify-center gap-2 mb-2">
                <h2 className="text-3xl font-bold">Gaurav</h2>
                <div className="bg-blue-500 text-white rounded-full p-1">
                  <CheckCircle className="w-4 h-4 fill-current" />
                </div>
              </div>
              <p className="text-zinc-500 font-medium mb-8">Professional Video Creator</p>

              <div className="grid grid-cols-3 gap-3 mb-8">
                <div className="bg-zinc-50 p-4 rounded-2xl">
                  <div className="font-bold text-lg">60K+</div>
                  <div className="text-[10px] text-zinc-400 uppercase tracking-widest">Followers</div>
                </div>
                <div className="bg-zinc-50 p-4 rounded-2xl">
                  <div className="font-bold text-lg">50+</div>
                  <div className="text-[10px] text-zinc-400 uppercase tracking-widest">Posts</div>
                </div>
                <div className="bg-zinc-50 p-4 rounded-2xl">
                  <div className="font-bold text-lg">10M+</div>
                  <div className="text-[10px] text-zinc-400 uppercase tracking-widest">Views</div>
                </div>
              </div>

              <div className="space-y-4 text-left">
                <a 
                  href="https://instagram.com/gauravyt_" 
                  target="_blank" 
                  rel="noopener noreferrer"
                  className="flex items-center gap-4 p-4 bg-zinc-50 hover:bg-zinc-100 rounded-2xl transition-all group"
                >
                  <div className="w-10 h-10 bg-white rounded-xl flex items-center justify-center shadow-sm group-hover:scale-110 transition-transform">
                    <Instagram className="w-5 h-5 text-pink-600" />
                  </div>
                  <div>
                    <div className="text-xs text-zinc-400">Instagram</div>
                    <div className="font-bold">gauravyt_</div>
                  </div>
                </a>
                <a 
                  href="mailto:businesswithgauravv@gmail.com" 
                  className="flex items-center gap-4 p-4 bg-zinc-50 hover:bg-zinc-100 rounded-2xl transition-all group"
                >
                  <div className="w-10 h-10 bg-white rounded-xl flex items-center justify-center shadow-sm group-hover:scale-110 transition-transform">
                    <Mail className="w-5 h-5 text-blue-600" />
                  </div>
                  <div>
                    <div className="text-xs text-zinc-400">Email</div>
                    <div className="font-bold">businesswithgauravv@gmail.com</div>
                  </div>
                </a>
              </div>
            </motion.div>
          )}

          {/* --- Privacy Policy --- */}
          {currentPage === 'privacy' && (
            <motion.div 
              key="privacy"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className="max-w-3xl mx-auto p-12 bg-white rounded-3xl shadow-xl my-12"
            >
              <h1 className="text-4xl font-bold mb-8 flex items-center gap-4">
                <Shield className="w-10 h-10 text-zinc-900" /> Privacy Policy
              </h1>
              <div className="prose prose-zinc max-w-none space-y-6 text-zinc-600">
                <p>This website respects your privacy. We do not collect personal data without your permission.</p>
                <div>
                  <h3 className="text-xl font-bold text-zinc-900 mb-2">1. Information Collection</h3>
                  <p>We may store basic information such as ratings or preferences using local storage for better user experience.</p>
                </div>
                <div>
                  <h3 className="text-xl font-bold text-zinc-900 mb-2">2. Cookies</h3>
                  <p>This website may use browser storage to improve functionality.</p>
                </div>
                <div>
                  <h3 className="text-xl font-bold text-zinc-900 mb-2">3. Third Party Links</h3>
                  <p>We are not responsible for external websites linked from this platform.</p>
                </div>
                <div>
                  <h3 className="text-xl font-bold text-zinc-900 mb-2">4. Data Security</h3>
                  <p>We try our best to keep your data secure but cannot guarantee complete security.</p>
                </div>
              </div>
              <button 
                onClick={() => navigateTo('home')}
                className="mt-12 bg-zinc-900 text-white px-8 py-3 rounded-xl font-bold hover:bg-zinc-800 transition-all"
              >
                Back to Home
              </button>
            </motion.div>
          )}

          {/* --- Copyright Policy --- */}
          {currentPage === 'copyright' && (
            <motion.div 
              key="copyright"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className="max-w-3xl mx-auto p-12 bg-white rounded-3xl shadow-xl my-12"
            >
              <h1 className="text-4xl font-bold mb-8 flex items-center gap-4">
                <Copyright className="w-10 h-10 text-zinc-900" /> Copyright Policy
              </h1>
              <div className="prose prose-zinc max-w-none space-y-6 text-zinc-600">
                <p>All content available on this website including text, images, design, and layout is protected under copyright laws.</p>
                <div>
                  <h3 className="text-xl font-bold text-zinc-900 mb-2">1. Content Ownership</h3>
                  <p>All movie data and design elements are owned by this platform unless stated otherwise.</p>
                </div>
                <div>
                  <h3 className="text-xl font-bold text-zinc-900 mb-2">2. Unauthorized Use</h3>
                  <p>Copying, modifying, distributing, or republishing content without permission is strictly prohibited.</p>
                </div>
                <div>
                  <h3 className="text-xl font-bold text-zinc-900 mb-2">3. External Content</h3>
                  <p>Some content may belong to respective owners. We do not claim ownership over third-party materials.</p>
                </div>
                <div>
                  <h3 className="text-xl font-bold text-zinc-900 mb-2">4. Reporting Issues</h3>
                  <p>If you believe your copyrighted content appears here, contact us for removal.</p>
                </div>
              </div>
              <button 
                onClick={() => navigateTo('home')}
                className="mt-12 bg-zinc-900 text-white px-8 py-3 rounded-xl font-bold hover:bg-zinc-800 transition-all"
              >
                Back to Home
              </button>
            </motion.div>
          )}
        </AnimatePresence>
      </main>

      <Footer />

      {/* --- Trailer Modal --- */}
      <AnimatePresence>
        {showTrailer && (
          <motion.div 
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-[100] bg-black/90 flex items-center justify-center p-4 md:p-10"
            onClick={() => setShowTrailer(null)}
          >
            <motion.div 
              initial={{ scale: 0.9, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.9, opacity: 0 }}
              className="relative w-full max-w-5xl aspect-video bg-black rounded-3xl overflow-hidden shadow-2xl"
              onClick={(e) => e.stopPropagation()}
            >
              <button 
                onClick={() => setShowTrailer(null)}
                className="absolute top-4 right-4 z-10 bg-white/10 hover:bg-white/20 text-white p-2 rounded-full backdrop-blur-md transition-all"
              >
                <X className="w-6 h-6" />
              </button>
              <iframe 
                src={showTrailer} 
                className="w-full h-full" 
                allowFullScreen 
                title="Trailer"
                allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
              />
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
