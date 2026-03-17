import React, { useState, useEffect } from 'react';
import {
  MapPin,
  Calendar,
  Users,
  Tent,
  Map,
  Star,
  Instagram,
  ChevronRight,
  Wind,
  Mountain,
  CheckCircle2,
  X,
  Building2,
  Waves,
  ExternalLink,
  Camera
} from 'lucide-react';

export default function App() {
  // 🧠 STATE VARIABLES
  const [isScrolled, setIsScrolled] = useState(false);
  const [selectedBusiness, setSelectedBusiness] = useState(null);

  // ⚡ EFFECT: Handle scroll for navbar shadow and background transitions
  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 50);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  // 🏢 MAIN BUSINESSES ARRAY (Data for the 4 Hero Cards)
  const businesses = [
    {
      id: 'stays',
      title: "Stays & Resorts",
      shortDesc: "Luxury cottages, forest retreats & riverside stays.",
      icon: <Building2 className="w-8 h-8 md:w-10 md:h-10" />,
      image: "https://images.unsplash.com/photo-1587061949409-02df41d5e562?auto=format&fit=crop&q=80&w=600",
      theme: {
        bg: "bg-purple-50",
        border: "border-purple-200",
        hover: "hover:border-purple-400 hover:shadow-purple-500/20",
        text: "text-purple-700",
        gradient: "from-purple-100 to-fuchsia-50",
        btn: "bg-purple-600 hover:bg-purple-700"
      },
      menuDetails: "Premium cottages, riverside luxury, and pool access. Upgrade your experience with luxury swiss tents or resort cottages, buffet meals, swimming pool access, and evening live music."
    },
    {
      id: 'rafting',
      title: "River Rafting",
      shortDesc: "12km, 16km & 26km Ganga rafting expeditions.",
      icon: <Waves className="w-8 h-8 md:w-10 md:h-10" />,
      image: "https://villagesquare.in/wp-content/uploads/2024/05/Lead-wikimedia-commons.jpg",
      theme: {
        bg: "bg-blue-50",
        border: "border-blue-200",
        hover: "hover:border-blue-400 hover:shadow-blue-500/20",
        text: "text-blue-700",
        gradient: "from-blue-100 to-cyan-50",
        btn: "bg-blue-600 hover:bg-blue-700"
      },
      menuDetails: "Conquer the rapids of the holy Ganges. Safe, expert-guided rafting tours for all levels, complete with cliff jumping and body surfing."
    },
    {
      id: 'camping',
      title: "Riverside Camping",
      shortDesc: "Cozy tents, bonfires, and meals by the river.",
      icon: <Tent className="w-8 h-8 md:w-10 md:h-10" />,
      image: "https://i.ytimg.com/vi/eJ1376DeUgA/maxresdefault.jpg",
      theme: {
        bg: "bg-emerald-50",
        border: "border-emerald-200",
        hover: "hover:border-emerald-400 hover:shadow-emerald-500/20",
        text: "text-emerald-700",
        gradient: "from-emerald-100 to-teal-50",
        btn: "bg-emerald-600 hover:bg-emerald-700"
      },
      menuDetails: "Perfect for backpackers and nature lovers. Enjoy cozy stays in secure tents, standard hygienic meals, and beautiful evening bonfires."
    },
    {
      id: 'adventures',
      title: "Extreme Adventures",
      shortDesc: "Bungee jumping, Ziplines, and Paragliding.",
      icon: <Wind className="w-8 h-8 md:w-10 md:h-10" />,
      image: "https://www.rishikulyogshalarishikesh.com/blog/wp-content/uploads/2025/09/thrilling-adventure-sports-and-activities-in-rishikesh.jpg",
      theme: {
        bg: "bg-orange-50",
        border: "border-orange-200",
        hover: "hover:border-orange-400 hover:shadow-orange-500/20",
        text: "text-orange-700",
        gradient: "from-orange-100 to-amber-50",
        btn: "bg-orange-600 hover:bg-orange-700"
      },
      menuDetails: "Adrenaline rush at its best. Book India's highest Bungee (109m), flying fox, giant swings, and scenic paragliding flights."
    }
  ];

  const popularDeals = [
    {
      title: "Riverside Getaway",
      features: ["Riverside camping", "All 4 meals included", "12 km river rafting"],
      price: "₹1,999",
      icon: <Tent className="w-8 h-8 text-emerald-600" />,
      popular: true
    },
    {
      title: "All-in-1 Adventure",
      features: ["Camping + Paragliding", "Rafting (16 km)", "Bungee Jumping (109 m)"],
      price: "₹10,500",
      icon: <Wind className="w-8 h-8 text-orange-500" />,
      popular: true
    },
    {
      title: "Scooty Add-on",
      features: ["Explore at your own pace", "Available with any package", "Maintained vehicles"],
      price: "₹500/day",
      icon: <MapPin className="w-8 h-8 text-blue-500" />,
      popular: false
    }
  ];

  const groupTrips = [
    { dates: "23–25 Jan", dest: "Rishikesh", status: "Booking Fast" },
    { dates: "30 Jan–1 Feb", dest: "Rishikesh–Mussoorie–Landour", status: "Open" },
    { dates: "13–15 Feb", dest: "Rishikesh–Suwakholi–Butterfly Village", status: "Filling Soon" },
  ];

  const instagramPosts = [
    { id: 1, thumbnail: "https://images.unsplash.com/photo-1544644181-1484b3fdfc62?auto=format&fit=crop&q=80&w=600", link: "https://instagram.com/akihi_tales", caption: "Morning views from our luxury riverside camps 🏕️✨" },
    { id: 2, thumbnail: "https://images.unsplash.com/photo-1533587900762-b9e71b26955a?auto=format&fit=crop&q=80&w=600", link: "https://instagram.com/akihi_tales", caption: "Conquering the rapids! 🌊" },
    { id: 3, thumbnail: "https://images.unsplash.com/photo-1522163723043-478ef79a5bb4?auto=format&fit=crop&q=80&w=600", link: "https://instagram.com/akihi_tales", caption: "Group trip success in Landour! 🏔️" },
    { id: 4, thumbnail: "https://images.unsplash.com/photo-1516466723877-e4ec1d736c8a?auto=format&fit=crop&q=80&w=600", link: "https://instagram.com/akihi_tales", caption: "India's highest bungee jumping! 🪂" }
  ];

  return (
    <div className="min-h-screen bg-[#faf9f6] text-slate-900 font-['Poppins',sans-serif] selection:bg-rose-200 selection:text-rose-900 overflow-x-hidden">
      {/* 🔡 Google Fonts Import & Custom Animations */}
      <style>
        {`
          @import url('https://fonts.googleapis.com/css2?family=Poppins:wght@400;500;600;700;800;900&display=swap');
          
          @keyframes fadeInUp {
            from { opacity: 0; transform: translateY(30px); }
            to { opacity: 1; transform: translateY(0); }
          }
          
          .animate-reveal {
            animation: fadeInUp 0.8s cubic-bezier(0.16, 1, 0.3, 1) forwards;
          }
        `}
      </style>

      {/* 🟢 AMBIENT DECORATIVE BACKGROUND BLURS */}
      <div className="fixed inset-0 z-0 overflow-hidden pointer-events-none">
        <div className="absolute top-[10%] left-[-5%] w-96 h-96 bg-rose-200/20 rounded-full blur-[120px]"></div>
        <div className="absolute top-[40%] right-[-10%] w-[500px] h-[500px] bg-amber-100/30 rounded-full blur-[150px]"></div>
        <div className="absolute bottom-[5%] left-[20%] w-80 h-80 bg-emerald-100/20 rounded-full blur-[100px]"></div>
      </div>

      {/* 🧭 NAVBAR */}
      <nav className={`fixed w-full z-50 transition-all duration-500 ${isScrolled ? 'bg-[#faf9f6]/90 backdrop-blur-md border-b border-slate-200 py-4 shadow-sm' : 'bg-transparent py-6'}`}>
        <div className="max-w-7xl mx-auto px-6 flex justify-between items-center">
          <div className="flex items-center gap-2 group cursor-pointer">
            <Mountain className="w-8 h-8 text-rose-500 group-hover:rotate-12 transition-transform" />
            <span className="text-2xl font-black tracking-tight text-slate-900">Akihi Tales</span>
          </div>
          <div className="hidden md:flex gap-8 text-sm font-bold text-slate-600">
            <a href="#deals" className="hover:text-rose-500 transition-colors">Popular Deals</a>
            <a href="#group" className="hover:text-rose-500 transition-colors">Group Trips</a>
            <a href="#latest-posts" className="hover:text-rose-500 transition-colors flex items-center gap-1">
              <Camera className="w-4 h-4" /> Latest Posts
            </a>
          </div>
          <a href="#custom" className="px-6 py-2.5 rounded-full bg-slate-900 hover:bg-slate-800 text-white font-bold transition-all shadow-md hover:shadow-lg hover:-translate-y-0.5 active:scale-95">
            Plan a Trip
          </a>
        </div>
      </nav>

      <main className="relative z-10 pb-20">

        {/* 🏔️ HERO SECTION */}
        <section className="relative pt-32 pb-24 lg:pt-44 lg:pb-36 mb-24">
          {/* Background Image Container */}
          <div
            className="absolute inset-0 z-0 bg-cover bg-center bg-no-repeat"
            style={{ backgroundImage: `url('/my-background.jpg')` }}
          >
            {/* Blend Overlay to transition into the background color */}
            <div className="absolute inset-0 bg-gradient-to-b from-transparent via-[#faf9f6]/40 to-[#faf9f6]"></div>
          </div>

          <div className="relative z-10 max-w-[1440px] mx-auto px-6">
            {/* Hero Text */}
            <div className="text-center max-w-3xl mx-auto mb-16 space-y-4 animate-reveal">
              <h1 className="text-5xl lg:text-6xl font-black leading-tight text-slate-900 tracking-tight">
                Experience Uttarakhand <br />
                <span className="text-transparent bg-clip-text bg-gradient-to-r from-rose-500 via-orange-500 to-amber-500">Exactly Your Way</span>
              </h1>
              <p className="text-lg md:text-xl text-slate-800 font-semibold opacity-90">
                Select an experience below to explore our curated menus and packages.
              </p>
            </div>

            {/* 🏢 4 BUSINESS CARDS GRID */}
            <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-12 animate-reveal" style={{ animationDelay: '0.2s' }}>
              {businesses.map((biz) => (
                <div
                  key={biz.id}
                  onClick={() => setSelectedBusiness(biz)}
                  className={`cursor-pointer group relative overflow-hidden rounded-[2.5rem] bg-white/80 backdrop-blur-md border-2 ${biz.theme.border} ${biz.theme.hover} transition-all duration-500 shadow-xl hover:shadow-2xl flex flex-col h-[520px] hover:-rotate-1 hover:scale-[1.02]`}
                >
                  {/* Image Section */}
                  <div className="h-[52%] w-full relative overflow-hidden shrink-0">
                    <img
                      src={biz.image}
                      alt={biz.title}
                      className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-1000 ease-out"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-white via-transparent to-transparent opacity-80"></div>
                  </div>

                  {/* Content Section */}
                  <div className="p-8 flex flex-col flex-1 items-center text-center relative z-10 -mt-14">
                    <div className={`w-20 h-20 rounded-2xl flex items-center justify-center mb-6 shadow-2xl group-hover:-translate-y-3 transition-transform duration-500 ${biz.theme.bg} ${biz.theme.text}`}>
                      {biz.icon}
                    </div>

                    <h3 className="text-2xl font-black mb-3 text-slate-900 tracking-tight">{biz.title}</h3>
                    <p className="text-base text-slate-600 mb-8 font-medium leading-relaxed px-2">{biz.shortDesc}</p>

                    <div className={`mt-auto flex items-center text-sm font-black transition-colors ${biz.theme.text}`}>
                      View Menu <ChevronRight className="w-5 h-5 ml-1 group-hover:translate-x-2 transition-transform" />
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* 📝 CUSTOM TRIP FORM */}
        <section id="custom" className="max-w-5xl mx-auto px-6 mb-36 animate-reveal">
          <div className="bg-white border border-slate-200 rounded-[3rem] p-10 md:p-14 shadow-2xl shadow-slate-200/50 relative overflow-hidden flex flex-col lg:flex-row gap-12 items-center">
            <div className="absolute top-0 right-0 w-64 h-64 bg-amber-50 rounded-full blur-3xl -z-10 translate-x-1/2 -translate-y-1/2"></div>

            <div className="flex-1 space-y-6">
              <h3 className="text-4xl font-black text-slate-900 leading-tight">
                Want something <br /> completely custom? ✨
              </h3>
              <p className="text-lg text-slate-600 font-medium leading-relaxed">
                Tell us your dream destination and group details. We'll design an itinerary that matches your vibe perfectly.
              </p>
            </div>

            <form className="flex-1 w-full space-y-5" onSubmit={(e) => e.preventDefault()}>
              <div className="relative">
                <Map className="absolute left-5 top-4 w-5 h-5 text-slate-400" />
                <input type="text" placeholder="Destination?" className="w-full bg-slate-50 border border-slate-200 rounded-2xl py-4 pl-14 pr-6 text-slate-900 focus:outline-none focus:border-rose-500 focus:ring-4 focus:ring-rose-500/10 transition-all font-medium" />
              </div>
              <div className="grid grid-cols-2 gap-5">
                <div className="relative">
                  <Calendar className="absolute left-5 top-4 w-5 h-5 text-slate-400" />
                  <input type="text" placeholder="Dates?" className="w-full bg-slate-50 border border-slate-200 rounded-2xl py-4 pl-14 pr-6 text-slate-900 focus:outline-none focus:border-rose-500 focus:ring-4 focus:ring-rose-500/10 transition-all font-medium" />
                </div>
                <div className="relative">
                  <Users className="absolute left-5 top-4 w-5 h-5 text-slate-400" />
                  <input type="number" placeholder="People?" className="w-full bg-slate-50 border border-slate-200 rounded-2xl py-4 pl-14 pr-6 text-slate-900 focus:outline-none focus:border-rose-500 focus:ring-4 focus:ring-rose-500/10 transition-all font-medium" />
                </div>
              </div>
              <button className="w-full mt-2 bg-slate-900 hover:bg-slate-800 text-white font-black py-5 rounded-2xl transition-all shadow-xl hover:shadow-2xl hover:-translate-y-1 active:scale-[0.98]">
                Get a Free Quote
              </button>
            </form>
          </div>
        </section>

        {/* 💎 POPULAR DEALS */}
        <section id="deals" className="max-w-7xl mx-auto px-6 mb-36 animate-reveal">
          <div className="flex items-center gap-4 mb-12">
            <div className="w-12 h-12 rounded-2xl bg-rose-500 flex items-center justify-center text-white shadow-lg">
              <CheckCircle2 className="w-6 h-6" />
            </div>
            <h2 className="text-4xl font-black text-slate-900 tracking-tight">Popular Combos</h2>
          </div>
          <div className="grid md:grid-cols-3 gap-10">
            {popularDeals.map((deal, idx) => (
              <div key={idx} className="group relative bg-white border border-slate-100 hover:border-slate-300 rounded-[2rem] p-10 transition-all duration-500 hover:-translate-y-3 hover:shadow-2xl">
                {deal.popular && (
                  <div className="absolute -top-4 -right-2 bg-rose-500 text-white text-xs font-black px-5 py-2 rounded-full shadow-xl transform rotate-6 uppercase tracking-widest">
                    Hot Deal
                  </div>
                )}
                <div className="bg-[#faf9f6] w-16 h-16 rounded-2xl flex items-center justify-center mb-8 group-hover:scale-110 group-hover:rotate-6 transition-transform shadow-inner">
                  {deal.icon}
                </div>
                <h3 className="text-2xl font-black mb-5 text-slate-900">{deal.title}</h3>
                <ul className="space-y-4 mb-10">
                  {deal.features.map((feat, fIdx) => (
                    <li key={fIdx} className="flex items-start gap-3 text-sm text-slate-600 font-semibold">
                      <Star className="w-4 h-4 text-amber-400 mt-0.5 shrink-0 fill-amber-400" />
                      <span>{feat}</span>
                    </li>
                  ))}
                </ul>
                <div className="mt-auto pt-8 border-t border-slate-50 flex items-center justify-between">
                  <div>
                    <span className="text-xs font-black text-slate-400 uppercase tracking-widest block mb-1">Starting from</span>
                    <span className="text-3xl font-black text-slate-900">{deal.price}</span>
                  </div>
                  <button className="w-12 h-12 rounded-2xl bg-slate-50 border border-slate-200 flex items-center justify-center group-hover:bg-slate-900 group-hover:text-white transition-all duration-300">
                    <ChevronRight className="w-6 h-6" />
                  </button>
                </div>
              </div>
            ))}
          </div>
        </section>

        {/* 🌟 GROUP TRIPS */}
        <section id="group" className="max-w-7xl mx-auto px-6 mb-36 animate-reveal">
          <div className="bg-slate-900 rounded-[3rem] p-10 lg:p-16 relative overflow-hidden text-white shadow-2xl">
            <div className="absolute top-0 right-0 w-[500px] h-[500px] bg-rose-500/20 rounded-full blur-[120px] -z-10 translate-x-1/2 -translate-y-1/2"></div>
            <div className="absolute bottom-0 left-0 w-96 h-96 bg-blue-500/10 rounded-full blur-[100px] -z-10 -translate-x-1/3 translate-y-1/3"></div>

            <div className="max-w-2xl mb-12">
              <h2 className="text-4xl font-black mb-4 flex items-center gap-4">
                <span className="text-rose-500">🌟</span> Upcoming Journeys
              </h2>
              <p className="text-slate-400 font-medium text-lg">Don't want to travel alone? Join our vibrant community of adventurers on these hand-picked group departures.</p>
            </div>

            <div className="space-y-6">
              {groupTrips.map((trip, idx) => (
                <div key={idx} className="flex flex-col md:flex-row md:items-center justify-between p-8 bg-white/5 hover:bg-white/10 border border-white/10 rounded-3xl transition-all duration-300 gap-6 group/item">
                  <div className="flex items-start md:items-center gap-6">
                    <div className="w-14 h-14 rounded-2xl bg-white/10 flex items-center justify-center shrink-0 backdrop-blur-md group-hover/item:bg-rose-500 transition-colors">
                      <Calendar className="w-6 h-6 text-rose-400 group-hover/item:text-white" />
                    </div>
                    <div>
                      <h4 className="font-black text-xl mb-1">{trip.dest}</h4>
                      <p className="text-slate-400 text-sm font-bold tracking-wide">{trip.dates}</p>
                    </div>
                  </div>
                  <div className="flex items-center gap-6">
                    <span className="text-xs font-black px-5 py-2.5 rounded-full bg-white/10 border border-white/5 text-slate-300 uppercase tracking-widest">
                      {trip.status}
                    </span>
                    <button className="px-8 py-3.5 rounded-2xl bg-white text-slate-900 font-black text-sm hover:bg-rose-500 hover:text-white transition-all transform hover:scale-105 active:scale-95">
                      Join Group
                    </button>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* 📸 LATEST POSTS */}
        <section id="latest-posts" className="max-w-7xl mx-auto px-6 mb-20 animate-reveal">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-8 mb-12">
            <div className="space-y-3">
              <div className="flex items-center gap-4">
                <Instagram className="w-10 h-10 text-pink-500" />
                <h2 className="text-4xl font-black text-slate-900 tracking-tight">Live Highlights</h2>
              </div>
              <p className="text-slate-500 font-medium text-lg">Follow our daily adventures and updates @akihi_tales</p>
            </div>
            <a href="https://instagram.com/akihi_tales" target="_blank" rel="noreferrer" className="inline-flex items-center gap-3 px-8 py-4 rounded-2xl bg-white border-2 border-slate-100 text-slate-900 font-black hover:bg-slate-50 transition-all shadow-sm hover:shadow-md">
              View Instagram <ExternalLink className="w-5 h-5" />
            </a>
          </div>

          <div className="grid grid-cols-2 lg:grid-cols-4 gap-6">
            {instagramPosts.map((post) => (
              <a key={post.id} href={post.link} target="_blank" rel="noreferrer" className="group relative aspect-square rounded-[2rem] overflow-hidden bg-slate-100 shadow-lg block">
                <img src={post.thumbnail} alt={post.caption} loading="lazy" className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-1000" />
                <div className="absolute inset-0 bg-slate-900/60 opacity-0 group-hover:opacity-100 transition-opacity duration-500 flex flex-col items-center justify-center p-8 text-center backdrop-blur-[2px]">
                  <Instagram className="w-10 h-10 text-white mb-4 transform translate-y-4 group-hover:translate-y-0 transition-transform duration-500" />
                  <p className="text-white text-sm font-bold line-clamp-3 leading-relaxed transform translate-y-4 group-hover:translate-y-0 transition-transform duration-500 delay-75 italic">"{post.caption}"</p>
                </div>
              </a>
            ))}
          </div>
        </section>

      </main>

      {/* 🏁 FOOTER */}
      <footer className="border-t border-slate-200 bg-[#faf9f6] pt-20 pb-10">
        <div className="max-w-7xl mx-auto px-6 flex flex-col md:flex-row items-center justify-between gap-10">
          <div className="flex items-center gap-3">
            <Mountain className="w-8 h-8 text-rose-500" />
            <span className="text-2xl font-black text-slate-900">Akihi Tales</span>
          </div>
          <p className="text-slate-500 text-sm text-center md:text-left font-bold max-w-sm">
            Crafting soulful journeys from the heart of Rishikesh to the peaks of Uttarakhand. 🏔️🌿
          </p>
          <div className="flex items-center gap-6">
            <span className="text-sm font-black text-slate-400 uppercase tracking-widest">© 2026 Khushwant</span>
          </div>
        </div>
      </footer>

      {/* 🛑 POPUP MODAL */}
      {selectedBusiness && (
        <div className="fixed inset-0 z-[100] flex items-center justify-center p-4">
          <div className="absolute inset-0 bg-slate-900/80 backdrop-blur-md transition-opacity" onClick={() => setSelectedBusiness(null)}></div>
          <div className="relative w-full max-w-2xl bg-white rounded-[3rem] shadow-2xl overflow-hidden animate-in fade-in zoom-in-95 duration-500 border border-slate-100 flex flex-col max-h-[90vh]">
            <div className={`h-40 bg-gradient-to-r ${selectedBusiness.theme.gradient} shrink-0`}></div>
            <button onClick={() => setSelectedBusiness(null)} className="absolute top-6 right-6 w-12 h-12 bg-white/50 hover:bg-white backdrop-blur-md rounded-2xl flex items-center justify-center text-slate-600 transition-all shadow-lg active:scale-90">
              <X className="w-6 h-6" />
            </button>
            <div className="p-10 -mt-20 relative overflow-y-auto">
              <div className={`w-24 h-24 bg-white rounded-3xl border-4 border-slate-50 flex items-center justify-center mb-8 shadow-2xl ${selectedBusiness.theme.text}`}>
                {selectedBusiness.icon}
              </div>
              <h2 className="text-4xl font-black mb-3 text-slate-900 tracking-tight">{selectedBusiness.title}</h2>
              <p className={`${selectedBusiness.theme.text} font-black mb-8 text-lg`}>{selectedBusiness.shortDesc}</p>
              <div className="bg-slate-50 border border-slate-200 rounded-[2rem] p-8 text-slate-700 leading-relaxed font-semibold text-lg">
                <p>{selectedBusiness.menuDetails}</p>
              </div>
              <button onClick={() => setSelectedBusiness(null)} className={`w-full mt-10 text-white font-black py-5 rounded-2xl transition-all shadow-xl hover:shadow-2xl active:scale-[0.98] ${selectedBusiness.theme.btn}`}>
                Close Menu
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}