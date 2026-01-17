// app/page.js
"use client";

import { useState, useEffect, useRef } from "react";
import Image from "next/image";
import Link from "next/link";

export default function HomePage() {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [isPlaying, setIsPlaying] = useState(false);
  const [currentTrack, setCurrentTrack] = useState("Live: Morning Show with RJ Sam");
  const [nowPlaying, setNowPlaying] = useState("Latest Bollywood Hits Mix");
  const [liveTime, setLiveTime] = useState("");
  const audioRef = useRef<HTMLAudioElement | null>(null);

  const tracks = [
    "Ed Sheeran - Shape of You",
    "Local Artist - Gujarat No Rhythms",
    "Arijit Singh - Tum Hi Ho",
    "Latest Bollywood Hits Mix",
    "Retro Classic - Summer of '69",
    "Prateek Kuhad - Cold/Mess",
    "AP Dhillon - Excuses"
  ];

  useEffect(() => {
    if (typeof window !== 'undefined') {
      const updateTime = () => {
        const now = new Date();
        const timeString = now.toLocaleTimeString('en-IN', {
          hour: '2-digit',
          minute: '2-digit',
          hour12: true
        });
        setLiveTime(`Live as of ${timeString}`);
      };

      updateTime();
      const timeInterval = setInterval(updateTime, 60000);

      let trackInterval: NodeJS.Timeout | undefined;
      if (isPlaying) {
        trackInterval = setInterval(() => {
          const randomTrack = tracks[Math.floor(Math.random() * tracks.length)];
          setCurrentTrack(`Live: ${randomTrack}`);
          setNowPlaying(randomTrack);
        }, 15000);
      }

      return () => {
        clearInterval(timeInterval);
        if (trackInterval) clearInterval(trackInterval);
      };
    }
  }, [isPlaying]);

  const togglePlay = () => {
    if (!audioRef.current) return;
    
    if (audioRef.current.paused) {
      audioRef.current.play();
      setIsPlaying(true);
    } else {
      audioRef.current.pause();
      setIsPlaying(false);
    }
  };

  const toggleMobileMenu = () => {
    setMobileMenuOpen(!mobileMenuOpen);
  };

  const scrollToSection = (sectionId: string) => {
    if (typeof window !== 'undefined') {
      const element = document.getElementById(sectionId);
      if (element) {
        element.scrollIntoView({ behavior: 'smooth', block: 'start' });
        setMobileMenuOpen(false);
      }
    }
  };

  const contactService = (serviceType: string) => {
    const services: Record<string, string> = {
      'highway': 'Highway Hoardings',
      'city': 'City Center Hoardings',
      'malls': 'Mall Branding',
      'cafes': 'Digital Signage Network',
      'themeparks': 'Theme Parks & Leisure Branding',
      'transport': 'Transit Media Network'
    };

    const serviceName = services[serviceType];
    const message = `Hi, I'm interested in your ${serviceName} service. Please provide more details about pricing and implementation.`;
    const whatsappNumber = '919687453588';

    window.open(`https://wa.me/${whatsappNumber}?text=${encodeURIComponent(message)}`, '_blank');
  };

  const handleSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    alert('Thank you for your message! We will get back to you soon.');
    (e.target as HTMLFormElement).reset();
  };

  return (
    <>
      {/* Sticky Header - Dark Theme */}
      <header className="fixed top-0 w-full bg-gray-900/95 backdrop-blur-sm z-50 border-b border-gray-800 shadow-lg">
        <div className="container mx-auto px-4 py-3">
          <div className="flex justify-between items-center">
            {/* Logo */}
            <button 
              onClick={() => scrollToSection('home')}
              className="flex items-center space-x-3 group"
            >
              <img 
                src="https://www.radio2pir.com/images/logotop1.png" 
                alt="Radio 2 PI R Logo" 
                className="h-10"
              />
              <span className="text-2xl font-bold text-white group-hover:text-yellow-400 transition">Radio 2PIR</span>
            </button>

            {/* Desktop Navigation */}
            <nav className="hidden md:flex space-x-6 items-center">
              {['home', 'about-us', 'podcasts', 'services', 'products', 'clients', 'jockeys', 'testimonials', 'channels', 'contact'].map((item) => (
                <button
                  key={item}
                  onClick={() => scrollToSection(item)}
                  className="text-gray-300 hover:text-yellow-400 transition capitalize font-medium hover:scale-105"
                >
                  {item.replace('-', ' ')}
                </button>
              ))}
              <Link
                href="/admin/login"
                className="bg-yellow-500 hover:bg-yellow-400 text-gray-900 font-bold px-4 py-2 rounded-lg transition text-sm shadow-lg hover:shadow-yellow-500/30"
              >
                Admin Login
              </Link>
            </nav>

            {/* Mobile Menu Button */}
            <button 
              onClick={toggleMobileMenu}
              className="md:hidden text-2xl text-white hover:text-yellow-400 transition"
            >
              {mobileMenuOpen ? '✕' : '☰'}
            </button>
          </div>
          
          {/* Mobile Navigation Menu */}
          {mobileMenuOpen && (
            <div className="md:hidden mt-4 pb-3 animate-fadeIn bg-gray-800 border border-gray-700 rounded-lg p-4 shadow-xl">
              <div className="flex flex-col space-y-3">
                {['home', 'about-us', 'podcasts', 'services', 'products', 'clients', 'jockeys', 'testimonials', 'channels', 'contact'].map((item) => (
                  <button
                    key={item}
                    onClick={() => scrollToSection(item)}
                    className="py-2 hover:text-yellow-400 text-left capitalize text-gray-300 font-medium hover:bg-gray-700/50 px-3 rounded"
                  >
                    {item.replace('-', ' ')}
                  </button>
                ))}
                <Link
                  href="/admin/login"
                  className="bg-yellow-500 hover:bg-yellow-400 text-gray-900 font-bold px-4 py-2 rounded-lg transition text-sm text-center mt-2 shadow-lg"
                >
                  Admin Login
                </Link>
              </div>
            </div>
          )}
        </div>
      </header>

      {/* Sticky Audio Player - Dark Theme */}
      <div className="fixed bottom-0 left-0 right-0 bg-gray-900 border-t border-gray-800 p-3 z-40 shadow-2xl">
        <div className="container mx-auto">
          <div className="flex flex-col md:flex-row items-center justify-between gap-3">
            <div className="flex items-center space-x-3">
              <div className="w-10 h-10 bg-gradient-to-r from-yellow-500 to-yellow-300 rounded-lg flex items-center justify-center shadow-lg">
                <span className="text-gray-900">📻</span>
              </div>
              <div>
                <p className="font-medium text-white">{currentTrack}</p>
                <p className="text-sm text-gray-400">Radio 2PIR • 98.3 FM</p>
              </div>
            </div>
            
            <div className="flex items-center space-x-4">
              <audio 
                ref={audioRef}
                controls 
                className="w-full md:w-64 bg-gray-800 rounded-lg"
              >
                <source src="https://live.radio2pir.com/chappan" type="audio/mpeg" />
                Your browser does not support audio element.
              </audio>
              <button 
                onClick={togglePlay}
                className="bg-yellow-500 hover:bg-yellow-400 text-gray-900 font-bold px-6 py-2 rounded-lg transition shadow-lg hover:shadow-yellow-500/30"
              >
                <span className={`mr-2`}>{isPlaying ? '⏸' : '▶'}</span>
                {isPlaying ? 'Pause' : 'Listen Live'}
              </button>
            </div>
          </div>
        </div>
      </div>

      <main className="pt-16 bg-gray-900">
        {/* 1. FULL PAGE BANNER - Dark Theme */}
        <section id="home" className="min-h-screen flex items-center justify-center relative overflow-hidden">
          <div className="absolute inset-0 bg-gradient-to-br from-gray-900 via-gray-800 to-purple-900/20 z-0"></div>
          <div 
            className="absolute inset-0 opacity-10 z-0 bg-cover bg-center"
            style={{ 
              backgroundImage: 'url(https://images.unsplash.com/photo-1598488035139-bdbb2231ce04?auto=format&fit=crop&w=2070)'
            }}
          ></div>
          
          <div className="container mx-auto px-4 relative z-10 text-center animate-fadeIn">
            <h1 className="text-5xl md:text-7xl font-bold mb-6 leading-tight text-white">
              Tune Into <span className="text-transparent bg-clip-text bg-gradient-to-r from-yellow-400 to-orange-400">Vibrations</span>
            </h1>
            <p className="text-xl md:text-2xl text-gray-300 mb-10 max-w-3xl mx-auto">
              India's premier radio experience. Live music, engaging talk shows, and innovative advertising solutions across Gujarat.
            </p>
            
            <div className="flex flex-col sm:flex-row gap-4 justify-center mb-16">
              <button 
                onClick={() => scrollToSection('contact')}
                className="bg-yellow-500 hover:bg-yellow-400 text-gray-900 font-bold py-3 px-8 rounded-lg text-lg transition transform hover:-translate-y-1 shadow-lg hover:shadow-yellow-500/30"
              >
                <span className="mr-2">📢</span> Advertise With Us
              </button>
              <button 
                onClick={() => scrollToSection('channels')}
                className="bg-transparent border-2 border-yellow-500 text-yellow-500 hover:bg-yellow-500/10 font-bold py-3 px-8 rounded-lg text-lg transition hover:scale-105"
              >
                <span className="mr-2">🎧</span> Explore Channels
              </button>
            </div>
            
            {/* Live Stats */}
            <div className="grid grid-cols-2 md:grid-cols-4 gap-6 max-w-4xl mx-auto">
              <div className="bg-gray-800/80 backdrop-blur-sm p-6 rounded-xl shadow-lg border border-gray-700 hover:border-yellow-500/50 transition">
                <div className="text-3xl md:text-4xl font-bold text-yellow-400">98.3</div>
                <div className="text-gray-400 text-sm">FM Frequency</div>
              </div>
              <div className="bg-gray-800/80 backdrop-blur-sm p-6 rounded-xl shadow-lg border border-gray-700 hover:border-yellow-500/50 transition">
                <div className="text-3xl md:text-4xl font-bold text-yellow-400">24/7</div>
                <div className="text-gray-400 text-sm">Live Streaming</div>
              </div>
              <div className="bg-gray-800/80 backdrop-blur-sm p-6 rounded-xl shadow-lg border border-gray-700 hover:border-yellow-500/50 transition">
                <div className="text-3xl md:text-4xl font-bold text-yellow-400">50K+</div>
                <div className="text-gray-400 text-sm">Monthly Listeners</div>
              </div>
              <div className="bg-gray-800/80 backdrop-blur-sm p-6 rounded-xl shadow-lg border border-gray-700 hover:border-yellow-500/50 transition">
                <div className="text-3xl md:text-4xl font-bold text-yellow-400">200+</div>
                <div className="text-gray-400 text-sm">Happy Clients</div>
              </div>
            </div>
          </div>
          
          <div className="absolute bottom-10 left-1/2 transform -translate-x-1/2 animate-bounce">
            <button onClick={() => scrollToSection('about-us')}>
              <span className="text-3xl text-yellow-400">↓</span>
            </button>
          </div>
        </section>

        {/* 2. ABOUT US - Dark Theme */}
        <section id="about-us" className="py-20 bg-gradient-to-br from-gray-900 to-gray-800">
          <div className="container mx-auto px-4">
            <div className="text-center mb-16">
              <h2 className="text-4xl font-bold mb-4 text-white">About <span className="text-transparent bg-clip-text bg-gradient-to-r from-yellow-400 to-orange-400">Radio 2PIR</span></h2>
              <p className="text-gray-400 max-w-3xl mx-auto">Leading radio media company providing innovative audio solutions since 2010</p>
            </div>
            
            <div className="grid md:grid-cols-2 gap-12 items-center">
              <div>
                <h3 className="text-3xl font-bold mb-6 text-white">World's First Personalized Radio Station</h3>
                <p className="text-gray-300 mb-6">
                  Radio 2 PI R is World's First Personalized Radio Station. In an era dominated by digital connectivity, our proposal unveils an innovative venture: the establishment of an Internet Radio platform. As traditional radio gives way to the boundless possibilities of online broadcasting, our initiative aims to carve a niche in the dynamic realm of virtual airwaves.
                </p>
                <p className="text-gray-300 mb-8">
                  Offering a diverse range of curated content, our Internet Radio promises an immersive auditory experience, seamlessly blending entertainment, information, and community engagement. Embracing the limitless reach of the web, we aspire to redefine radio, fostering a global community united by the power of sound.
                </p>

                <div className="flex flex-wrap gap-4">
                  <div className="bg-gray-800/80 backdrop-blur-sm p-4 rounded-lg shadow-lg border border-gray-700 hover:border-yellow-500/50 transition">
                    <span className="text-yellow-400 text-2xl mb-2 block">📡</span>
                    <h4 className="font-bold text-white">24/7 Global Reach</h4>
                    <p className="text-sm text-gray-400">Internet broadcasting worldwide</p>
                  </div>
                  <div className="bg-gray-800/80 backdrop-blur-sm p-4 rounded-lg shadow-lg border border-gray-700 hover:border-yellow-500/50 transition">
                    <span className="text-yellow-400 text-2xl mb-2 block">👥</span>
                    <h4 className="font-bold text-white">Personalized Experience</h4>
                    <p className="text-sm text-gray-400">Tailored content for listeners</p>
                  </div>
                  <div className="bg-gray-800/80 backdrop-blur-sm p-4 rounded-lg shadow-lg border border-gray-700 hover:border-yellow-500/50 transition">
                    <span className="text-yellow-400 text-2xl mb-2 block">💡</span>
                    <h4 className="font-bold text-white">Innovation First</h4>
                    <p className="text-sm text-gray-400">Pioneering internet radio</p>
                  </div>
                </div>
              </div>
              
              <div className="space-y-8">
                <div className="relative">
                  <div className="bg-gradient-to-br from-yellow-500/20 to-orange-500/20 rounded-2xl p-1">
                    <div className="rounded-2xl w-full h-64 bg-gray-700 relative overflow-hidden">
                      <img 
                        src="https://images.unsplash.com/photo-1493225457124-a3eb161ffa5f?auto=format&fit=crop&w=1000&q=80"
                        alt="Radio Broadcasting Studio"
                        className="rounded-2xl w-full h-full object-cover opacity-90"
                      />
                    </div>
                  </div>
                  <div className="absolute -bottom-6 -right-6 bg-gray-800 p-6 rounded-xl shadow-xl max-w-xs border border-gray-700">
                    <div className="text-4xl font-bold text-yellow-400">5+</div>
                    <div className="text-lg font-bold text-white">Years of Excellence</div>
                    <div className="text-gray-400 text-sm">In radio broadcasting</div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* 3. PODCASTS - Dark Theme */}
        <section id="podcasts" className="py-20 bg-gray-900">
          <div className="container mx-auto px-4">
            {/* Header */}
            <div className="flex flex-col md:flex-row justify-between items-start md:items-center mb-12 gap-4">
              <div>
                <h2 className="text-4xl font-bold mb-2 text-white">
                  Popular <span className="text-transparent bg-clip-text bg-gradient-to-r from-yellow-400 to-orange-400">Podcasts</span>
                </h2>
                <p className="text-gray-400">
                  Listen to our most engaging shows and special episodes on demand.
                </p>
              </div>
              <Link href="/podcast" className="text-yellow-400 hover:text-yellow-300 font-medium flex items-center group">
                View All <span className="ml-2 group-hover:translate-x-1 transition">→</span>
              </Link>
            </div>

            {/* Podcast Cards */}
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
              {/* Podcast 1 */}
              <div className="bg-gray-800 rounded-xl overflow-hidden shadow-lg hover:shadow-2xl hover:-translate-y-1 transition-all duration-300 border border-gray-700 hover:border-yellow-500/50">
                <div className="relative">
                  <div className="w-full h-48 relative">
                    <img 
                      src="https://www.radio2pir.com/images/world-atheletes-day.png" 
                      alt="World Athletes Day"
                      className="w-full h-full object-cover"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-black/80 to-transparent"></div>
                    <div className="absolute bottom-3 left-3 flex items-center gap-2">
                      <span className="bg-yellow-500 text-gray-900 px-3 py-1 rounded-full text-xs font-bold">
                        Special Episode
                      </span>
                    </div>
                  </div>
                </div>
                <div className="p-5 flex flex-col h-full">
                  <h3 className="text-lg font-bold mb-1 text-white">World Athletes Day</h3>
                  <p className="text-gray-400 text-sm mb-4">
                    Inspiring stories and conversations with athletes and fitness experts.
                  </p>
                  <div className="mt-auto flex items-center justify-between">
                    <span className="text-yellow-400 text-xs font-medium uppercase">about</span>
                    <Link 
                      href="/podcast/podcast1"
                      className="bg-gray-700 hover:bg-yellow-500 hover:text-gray-900 text-yellow-400 px-4 py-2 rounded-full text-xs font-bold flex items-center gap-2 transition"
                    >
                      <span className="text-xs">▶</span> Listen Now
                    </Link>
                  </div>
                </div>
              </div>

              {/* Podcast 2 */}
              <div className="bg-gray-800 rounded-xl overflow-hidden shadow-lg hover:shadow-2xl hover:-translate-y-1 transition-all duration-300 border border-gray-700 hover:border-yellow-500/50">
                <div className="relative">
                  <div className="w-full h-48 relative">
                    <img 
                      src="https://www.radio2pir.com/images/TIWARI.jpg" 
                      alt="Podcast Tiwari"
                      className="w-full h-full object-cover"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-black/80 to-transparent"></div>
                    <div className="absolute bottom-3 left-3 flex items-center gap-2">
                      <span className="bg-yellow-500 text-gray-900 px-3 py-1 rounded-full text-xs font-bold">
                        Talk Show
                      </span>
                    </div>
                  </div>
                </div>
                <div className="p-5 flex flex-col h-full">
                  <h3 className="text-lg font-bold mb-1 text-white">Tiwari Speaks</h3>
                  <p className="text-gray-400 text-sm mb-4">
                    Candid conversations, real stories and powerful opinions with Tiwari.
                  </p>
                  <div className="mt-auto flex items-center justify-between">
                    <span className="text-yellow-400 text-xs font-medium uppercase">New</span>
                    <Link 
                      href="/podcast/podcast2"
                      className="bg-gray-700 hover:bg-yellow-500 hover:text-gray-900 text-yellow-400 px-4 py-2 rounded-full text-xs font-bold flex items-center gap-2 transition"
                    >
                      <span className="text-xs">▶</span> Listen Now
                    </Link>
                  </div>
                </div>
              </div>

              {/* Podcast 3 */}
              <div className="bg-gray-800 rounded-xl overflow-hidden shadow-lg hover:shadow-2xl hover:-translate-y-1 transition-all duration-300 border border-gray-700 hover:border-yellow-500/50">
                <div className="relative">
                  <div className="w-full h-48 relative">
                    <img 
                      src="https://www.radio2pir.com/images/actingkabhoot.jpg" 
                      alt="Acting Ka Bhoot"
                      className="w-full h-full object-cover"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-black/80 to-transparent"></div>
                    <div className="absolute bottom-3 left-3 flex items-center gap-2">
                      <span className="bg-yellow-500 text-gray-900 px-3 py-1 rounded-full text-xs font-bold">
                        Drama
                      </span>
                    </div>
                  </div>
                </div>
                <div className="p-5 flex flex-col h-full">
                  <h3 className="text-lg font-bold mb-1 text-white">Acting Ka Bhoot</h3>
                  <p className="text-gray-400 text-sm mb-4">
                    Fun, drama and behind‑the‑scenes stories from the world of acting.
                  </p>
                  <div className="mt-auto flex items-center justify-between">
                    <span className="text-yellow-400 text-xs font-medium uppercase">Popular</span>
                    <Link 
                      href="/podcast/podcast3"
                      className="bg-gray-700 hover:bg-yellow-500 hover:text-gray-900 text-yellow-400 px-4 py-2 rounded-full text-xs font-bold flex items-center gap-2 transition"
                    >
                      <span className="text-xs">▶</span> Listen Now
                    </Link>
                  </div>
                </div>
              </div>

              {/* Podcast 4 */}
              <div className="bg-gray-800 rounded-xl overflow-hidden shadow-lg hover:shadow-2xl hover:-translate-y-1 transition-all duration-300 border border-gray-700 hover:border-yellow-500/50">
                <div className="relative">
                  <div className="w-full h-48 relative">
                    <img 
                      src="https://www.radio2pir.com/images/conjunctivitis.jpg" 
                      alt="Health Podcast"
                      className="w-full h-full object-cover"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-black/80 to-transparent"></div>
                    <div className="absolute bottom-3 left-3 flex items-center gap-2">
                      <span className="bg-yellow-500 text-gray-900 px-3 py-1 rounded-full text-xs font-bold">
                        Health Talk
                      </span>
                    </div>
                  </div>
                </div>
                <div className="p-5 flex flex-col h-full">
                  <h3 className="text-lg font-bold mb-1 text-white">Health Talk: Conjunctivitis</h3>
                  <p className="text-gray-400 text-sm mb-4">
                    Simple, clear guidance from doctors on eye care and seasonal infections.
                  </p>
                  <div className="mt-auto flex items-center justify-between">
                    <span className="text-yellow-400 text-xs font-medium uppercase">Expert</span>
                    <Link 
                      href="/podcast/podcast4"
                      className="bg-gray-700 hover:bg-yellow-500 hover:text-gray-900 text-yellow-400 px-4 py-2 rounded-full text-xs font-bold flex items-center gap-2 transition"
                    >
                      <span className="text-xs">▶</span> Listen Now
                    </Link>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* 4. SERVICES - Dark Theme */}
        <section id="services" className="py-20 bg-gradient-to-br from-gray-900 to-gray-800">
          <div className="container mx-auto px-4">
            {/* Section Header */}
            <div className="text-center mb-16">
              <h2 className="text-4xl font-bold mb-4 text-white">
                Our <span className="text-transparent bg-clip-text bg-gradient-to-r from-yellow-400 to-orange-400">Services</span>
              </h2>
              <p className="text-gray-400 max-w-3xl mx-auto">
                360° outdoor and ambient media solutions for brands that want high-impact visibility.
              </p>
            </div>

            {/* Hoarding / Outdoor Media */}
            <div className="mb-16">
              <h3 className="text-3xl font-bold mb-4 text-center text-white">
                Large Format <span className="text-transparent bg-clip-text bg-gradient-to-r from-yellow-400 to-orange-400">Hoarding</span>
              </h3>
              <p className="text-gray-300 text-center mb-10 max-w-3xl mx-auto">
                High-impact outdoor hoardings across highways, city centers, malls and transit hubs in multiple cities.
              </p>

              <div className="grid gap-8 md:grid-cols-3">
                {/* Highway Billboards */}
                <div className="bg-gray-800 rounded-xl p-6 h-full hover:scale-105 hover:shadow-xl transition-all duration-300 border border-gray-700 hover:border-yellow-500/50">
                  <div className="relative mb-4">
                    <div className="w-full h-48 relative rounded-lg overflow-hidden">
                      <img
                        src="https://images.unsplash.com/photo-1625246333195-78d9c38ad449?auto=format&fit=crop&w=400&q=80"
                        alt="Highway Billboard"
                        className="w-full h-full object-cover"
                      />
                      <div className="absolute inset-0 bg-gradient-to-t from-black/80 to-transparent"></div>
                    </div>
                    <div className="absolute bottom-3 left-3">
                      <span className="bg-yellow-500 text-gray-900 px-3 py-1 rounded-full text-xs font-semibold">
                        20+ Highway Locations
                      </span>
                    </div>
                  </div>
                  <h4 className="text-xl font-bold mb-2 text-white">Highway Hoardings</h4>
                  <p className="text-gray-400 text-sm mb-4">
                    Long‑distance visibility on key intercity routes for brand dominance.
                  </p>
                  <div className="flex items-center justify-between">
                    <span className="text-yellow-400 font-semibold text-sm">From ₹25,000 / month</span>
                    <button 
                      onClick={() => contactService('highway')}
                      className="bg-yellow-500 hover:bg-yellow-400 text-gray-900 px-4 py-2 rounded-lg text-xs font-bold transition shadow-lg hover:shadow-yellow-500/30"
                    >
                      Get Quote
                    </button>
                  </div>
                </div>

                {/* City Center Billboards */}
                <div className="bg-gray-800 rounded-xl p-6 h-full hover:scale-105 hover:shadow-xl transition-all duration-300 border border-gray-700 hover:border-yellow-500/50">
                  <div className="relative mb-4">
                    <div className="w-full h-48 relative rounded-lg overflow-hidden">
                      <img
                        src="https://images.unsplash.com/photo-1449824913935-59a10b8d2000?auto=format&fit=crop&w=400&q=80"
                        alt="City Center Billboard"
                        className="w-full h-full object-cover"
                      />
                      <div className="absolute inset-0 bg-gradient-to-t from-black/80 to-transparent"></div>
                    </div>
                    <div className="absolute bottom-3 left-3">
                      <span className="bg-yellow-500 text-gray-900 px-3 py-1 rounded-full text-xs font-semibold">
                        12 Prime Spots
                      </span>
                    </div>
                  </div>
                  <h4 className="text-xl font-bold mb-2 text-white">City Center Hoardings</h4>
                  <p className="text-gray-400 text-sm mb-4">
                    Premium locations near markets, junctions and business districts.
                  </p>
                  <div className="flex items-center justify-between">
                    <span className="text-yellow-400 font-semibold text-sm">From ₹35,000 / month</span>
                    <button 
                      onClick={() => contactService('city')}
                      className="bg-yellow-500 hover:bg-yellow-400 text-gray-900 px-4 py-2 rounded-lg text-xs font-bold transition shadow-lg hover:shadow-yellow-500/30"
                    >
                      Get Quote
                    </button>
                  </div>
                </div>

                {/* Mall Billboards */}
                <div className="bg-gray-800 rounded-xl p-6 h-full hover:scale-105 hover:shadow-xl transition-all duration-300 border border-gray-700 hover:border-yellow-500/50">
                  <div className="relative mb-4">
                    <div className="w-full h-48 relative rounded-lg overflow-hidden">
                      <img
                        src="https://images.unsplash.com/photo-1441986300917-64674bd600d8?auto=format&fit=crop&w=400&q=80"
                        alt="Mall Billboard"
                        className="w-full h-full object-cover"
                      />
                      <div className="absolute inset-0 bg-gradient-to-t from-black/80 to-transparent"></div>
                    </div>
                    <div className="absolute bottom-3 left-3">
                      <span className="bg-yellow-500 text-gray-900 px-3 py-1 rounded-full text-xs font-semibold">
                        8+ Premium Malls
                      </span>
                    </div>
                  </div>
                  <h4 className="text-xl font-bold mb-2 text-white">Mall Branding</h4>
                  <p className="text-gray-400 text-sm mb-4">
                    Engage high‑spend audiences inside top malls and retail destinations.
                  </p>
                  <div className="flex items-center justify-between">
                    <span className="text-yellow-400 font-semibold text-sm">From ₹45,000 / month</span>
                    <button 
                      onClick={() => contactService('malls')}
                      className="bg-yellow-500 hover:bg-yellow-400 text-gray-900 px-4 py-2 rounded-lg text-xs font-bold transition shadow-lg hover:shadow-yellow-500/30"
                    >
                      Get Quote
                    </button>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* 11. CONTACT US - Dark Theme */}
        <section id="contact" className="py-20 bg-gray-900">
          <div className="container mx-auto px-4">
            <div className="text-center mb-16">
              <h2 className="text-4xl font-bold mb-4 text-white">Get In <span className="text-transparent bg-clip-text bg-gradient-to-r from-yellow-400 to-orange-400">Touch</span></h2>
              <p className="text-gray-400 max-w-3xl mx-auto">Contact us for advertising, partnerships, or any inquiries</p>
            </div>

            <div className="grid md:grid-cols-2 gap-12">
              {/* Contact Form */}
              <div className="bg-gray-800 rounded-xl p-8 border border-gray-700 shadow-xl">
                <h3 className="text-2xl font-bold mb-6 text-white">Send us a Message</h3>

                <form onSubmit={handleSubmit}>
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-6">
                    <div>
                      <label className="block text-gray-400 mb-2">Your Name</label>
                      <input 
                        type="text"
                        className="w-full bg-gray-700 border border-gray-600 rounded-lg px-4 py-3 focus:outline-none focus:border-yellow-500 text-white placeholder-gray-500"
                        placeholder="Enter your name"
                        required
                      />
                    </div>
                    <div>
                      <label className="block text-gray-400 mb-2">Email Address</label>
                      <input 
                        type="email"
                        className="w-full bg-gray-700 border border-gray-600 rounded-lg px-4 py-3 focus:outline-none focus:border-yellow-500 text-white placeholder-gray-500"
                        placeholder="Enter your email"
                        required
                      />
                    </div>
                  </div>

                  <div className="mb-6">
                    <label className="block text-gray-400 mb-2">Subject</label>
                    <select className="w-full bg-gray-700 border border-gray-600 rounded-lg px-4 py-3 focus:outline-none focus:border-yellow-500 text-white">
                      <option value="" className="bg-gray-800">Select inquiry type</option>
                      <option value="advertising" className="bg-gray-800">Advertising Services</option>
                      <option value="hoarding" className="bg-gray-800">Outside Hoarding</option>
                      <option value="ambient" className="bg-gray-800">Ambient Media</option>
                      <option value="products" className="bg-gray-800">Product Inquiry</option>
                      <option value="partnership" className="bg-gray-800">Partnership</option>
                      <option value="general" className="bg-gray-800">General Inquiry</option>
                    </select>
                  </div>

                  <div className="mb-6">
                    <label className="block text-gray-400 mb-2">Message</label>
                    <textarea
                      rows={5}
                      className="w-full bg-gray-700 border border-gray-600 rounded-lg px-4 py-3 focus:outline-none focus:border-yellow-500 text-white placeholder-gray-500"
                      placeholder="Tell us about your requirements..."
                      required
                    ></textarea>
                  </div>

                  <button type="submit" className="w-full bg-yellow-500 hover:bg-yellow-400 text-gray-900 font-bold py-3 rounded-lg shadow-lg hover:shadow-yellow-500/30 transition">
                    Send Message <span className="ml-2">📨</span>
                  </button>
                </form>
              </div>

              {/* Contact Info & Social */}
              <div>
                <div className="mb-8">
                  <h3 className="text-2xl font-bold mb-6 text-white">Contact <span className="text-transparent bg-clip-text bg-gradient-to-r from-yellow-400 to-orange-400">Information</span></h3>

                  <div className="space-y-6">
                    <div className="flex items-start">
                      <div className="bg-yellow-500/20 p-3 rounded-lg mr-4">
                        <span className="text-yellow-400">📍</span>
                      </div>
                      <div>
                        <div className="font-bold text-white">Studio Address</div>
                        <div className="text-gray-400">B/5, Anand Mangal1 Nr, Swastik Char Rasta, Chimanlal Girdharlal Rd, Navrangpura, Ahmedabad, Gujarat 380009, IN</div>
                      </div>
                    </div>

                    <div className="flex items-start">
                      <div className="bg-yellow-500/20 p-3 rounded-lg mr-4">
                        <span className="text-yellow-400">📞</span>
                      </div>
                      <div>
                        <div className="font-bold text-white">Phone Number</div>
                        <div className="text-gray-400">+91 09687453588</div>
                        <div className="text-sm text-gray-500">Mon-Sat, 9:00 AM - 7:00 PM</div>
                      </div>
                    </div>

                    <div className="flex items-start">
                      <div className="bg-yellow-500/20 p-3 rounded-lg mr-4">
                        <span className="text-yellow-400">✉️</span>
                      </div>
                      <div>
                        <div className="font-bold text-white">Email Address</div>
                        <div className="text-gray-400">radio2pir@gmail.com</div>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>
      </main>

      {/* Footer - Dark Theme */}
      <footer className="bg-gray-900 border-t border-gray-800 py-12">
        <div className="container mx-auto px-4">
          <div className="grid grid-cols-1 md:grid-cols-4 gap-8 mb-8">
            <div>
              <div className="flex items-center space-x-3 mb-6">
                <img src="https://www.radio2pir.com/images/logotop1.png" alt="Radio 2PIR Logo" className="h-10 filter brightness-0 invert" />
                <span className="text-2xl font-bold text-white">Radio 2PIR</span>
              </div>
              <p className="text-gray-400 mb-6">Your voice, your music, your community. Broadcasting since 2010.</p>
              <div className="flex space-x-4">
                <a href="#" className="text-gray-400 hover:text-yellow-400 transition">📱</a>
                <a href="#" className="text-gray-400 hover:text-yellow-400 transition">📺</a>
                <a href="#" className="text-gray-400 hover:text-yellow-400 transition">👥</a>
                <a href="#" className="text-gray-400 hover:text-yellow-400 transition">💬</a>
              </div>
            </div>

            <div>
              <h3 className="text-xl font-bold mb-6 text-white">Quick Links</h3>
              <ul className="space-y-3">
                <li><button onClick={() => scrollToSection('home')} className="text-gray-400 hover:text-yellow-400 transition">Home</button></li>
                <li><button onClick={() => scrollToSection('about-us')} className="text-gray-400 hover:text-yellow-400 transition">About Us</button></li>
                <li><button onClick={() => scrollToSection('services')} className="text-gray-400 hover:text-yellow-400 transition">Services</button></li>
                <li><button onClick={() => scrollToSection('products')} className="text-gray-400 hover:text-yellow-400 transition">Products</button></li>
              </ul>
            </div>

            <div>
              <h3 className="text-xl font-bold mb-6 text-white">Services</h3>
              <ul className="space-y-3">
                <li><button onClick={() => scrollToSection('services')} className="text-gray-400 hover:text-yellow-400 transition">Outside Hoarding</button></li>
                <li><button onClick={() => scrollToSection('services')} className="text-gray-400 hover:text-yellow-400 transition">Ambient Media</button></li>
                <li><Link href="/podcast" className="text-gray-400 hover:text-yellow-400 transition">Podcasts</Link></li>
              </ul>
            </div>

            <div>
              <h3 className="text-xl font-bold mb-6 text-white">Newsletter</h3>
              <p className="text-gray-400 mb-4">Subscribe for updates on shows, events, and offers</p>
              <div className="flex">
                <input 
                  type="email"
                  placeholder="Your email"
                  className="bg-gray-800 border border-gray-600 rounded-l-lg px-4 py-3 w-full focus:outline-none focus:border-yellow-500 text-white placeholder-gray-500"
                />
                <button className="bg-yellow-500 hover:bg-yellow-400 text-gray-900 px-4 rounded-r-lg transition">
                  <span>📨</span>
                </button>
              </div>
            </div>
          </div>

          <div className="border-t border-gray-800 pt-8 text-center text-gray-400">
            <p>&copy; 2023 Radio 2PIR Media Company. All rights reserved.</p>
          </div>
        </div>
      </footer>
    </>
  );
}