'use client';

import { useState } from 'react';
import { 
  Menu, 
  Search, 
  Star, 
  ArrowUpRight, 
  MapPin,
  Heart,
  MessageCircle,
  Share2,
  Users,
  Award,
  ShieldCheck,
  ChevronRight
} from 'lucide-react';
import { cn } from '@/lib/utils';

export default function Home() {
  const [activeTab, setActiveTab] = useState('Homestays');

  return (
    <main className="bg-[#e5e5e5] min-h-screen text-[#1a1a1a] font-sans selection:bg-[#ff9500] selection:text-white overflow-x-hidden">
      {/* Navbar */}
      <nav className="flex items-center justify-between px-4 md:px-8 py-6 max-w-[1440px] mx-auto">
        <div className="flex items-center gap-4">
          <button className="bg-white/50 backdrop-blur-md px-6 md:px-8 py-3 rounded-full text-xs md:sm font-bold shadow-sm hover:bg-white transition-all">
            Menu
          </button>
          <div className="hidden lg:flex gap-6">
            {['Services', 'About Us', 'Career', 'Contact Us'].map(link => (
              <button key={link} className="text-[10px] font-black uppercase tracking-[0.2em] opacity-40 hover:opacity-100 transition-opacity">
                {link}
              </button>
            ))}
          </div>
        </div>
        
        <div className="flex items-center gap-2">
          <div className="w-4 h-4 md:w-5 md:h-5 bg-[#ff9500] rounded flex items-center justify-center text-white text-[8px] md:text-[10px] font-bold">✓</div>
          <span className="text-lg md:text-xl font-black tracking-tight uppercase">TripTay</span>
        </div>

        <div className="flex items-center gap-2 md:gap-4">
          <button className="hidden sm:block text-[9px] md:text-[10px] font-black uppercase tracking-[0.2em] text-[#ff9500] hover:scale-105 transition-transform">
             Become a Vendor
          </button>
          <button className="bg-[#111111] text-white px-6 md:px-8 py-3 rounded-full text-xs md:sm font-bold shadow-lg hover:scale-105 transition-all">
            Sign-in
          </button>
        </div>
      </nav>

      {/* Hero Section */}
      <section className="pt-8 md:pt-12 pb-16 md:pb-24 px-4 text-center overflow-hidden">
        <div className="max-w-[1440px] mx-auto">
          <p className="text-sm md:text-xl font-medium mb-4 text-[#444] animate-in fade-in slide-in-from-bottom-4 duration-700 uppercase tracking-[0.2em]">Rural India Awakes on</p>
          <h1 className="text-[clamp(4rem,20vw,18rem)] font-black leading-[0.8] tracking-tighter mb-12 md:mb-20 px-2 sm:px-4">
            dream stay
          </h1>
          
          <div className="relative max-w-[1280px] mx-auto rounded-[2.5rem] md:rounded-[5rem] overflow-hidden shadow-2xl bg-white aspect-[4/5] sm:aspect-[16/9] md:aspect-[16/8] group">
            <img 
              src="/images/hero-bedroom.jpg" 
              alt="Rural Homestay" 
              className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-1000"
            />
            
            {/* Search Pill - Mobile Optimized */}
            <div className="absolute bottom-6 md:bottom-12 left-4 right-4 md:left-1/2 md:-translate-x-1/2 md:w-auto bg-white/95 backdrop-blur-2xl p-4 md:p-4 md:pl-12 rounded-3xl md:rounded-full flex flex-col md:flex-row items-center gap-4 md:gap-16 shadow-2xl border border-white/20">
              <div className="flex flex-col md:flex-row items-center gap-4 md:gap-16 w-full">
                <div className="text-center md:text-left w-full md:w-auto">
                  <p className="text-[9px] md:text-[10px] font-bold text-[#ff9500] uppercase tracking-widest mb-1 flex items-center justify-center md:justify-start gap-1">
                    <MapPin size={10} /> Search location...
                  </p>
                  <p className="text-xs md:text-sm font-black">Munnar, Kerala</p>
                </div>
                <div className="hidden sm:block h-px md:h-8 w-full md:w-px bg-black/5" />
                <div className="hidden sm:flex text-center md:text-left w-full md:w-auto flex-col">
                  <p className="text-[9px] md:text-[10px] font-bold text-[#ff9500] uppercase tracking-widest mb-1">
                    📅 Check-in / Out
                  </p>
                  <p className="text-xs md:text-sm font-black">dd-mm-yyyy</p>
                </div>
                <div className="h-px md:h-8 w-full md:w-px bg-black/5" />
                <div className="text-center md:text-left w-full md:w-auto">
                  <p className="text-[9px] md:text-[10px] font-bold text-[#ff9500] uppercase tracking-widest mb-1">
                    👥 Travellers
                  </p>
                  <p className="text-xs md:text-sm font-black">2 People</p>
                </div>
              </div>
              <button className="bg-[#ff9500] w-full md:w-auto p-5 md:p-7 rounded-2xl md:rounded-full text-white hover:scale-105 md:hover:scale-110 transition-transform shadow-lg flex items-center justify-center">
                <Search size={24} className="stroke-[3]" />
              </button>
            </div>
          </div>
        </div>
      </section>

      {/* Philosophy Section (Our Story) */}
      <section className="py-16 md:py-32 px-6 md:px-8 max-w-[1440px] mx-auto overflow-hidden">
         <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 md:gap-24 items-center">
            <div className="space-y-8 md:space-y-12">
               <p className="text-[10px] font-black uppercase tracking-[0.5em] text-[#ff9500]">Our Story</p>
               <h2 className="text-4xl md:text-7xl font-black leading-[1.1] md:leading-[0.9] tracking-tighter italic-serif">
                 "Does a city dweller ever get to experience the fragrance of the soil?"
               </h2>
               <p className="text-lg md:text-xl text-black/60 leading-relaxed font-medium">
                 Triptay.com was born from this simple question. We connect you to rural homestays, empowers local communities, and delivers unique, safe experiences to travelers.
               </p>
               <div className="flex flex-col sm:flex-row gap-4">
                  <button className="w-full sm:w-auto bg-[#111] text-white px-10 py-5 rounded-2xl font-black uppercase tracking-widest text-xs hover:bg-[#ff9500] transition-colors shadow-xl">Explore India</button>
                  <button className="w-full sm:w-auto bg-white border text-black px-10 py-5 rounded-2xl font-black uppercase tracking-widest text-xs hover:bg-black hover:text-white transition-all shadow-lg text-center">Become a Host</button>
               </div>
            </div>
            <div className="relative group mt-8 lg:mt-0">
               <img src="/images/homestay-interior.jpg" className="w-full h-[350px] md:h-[600px] object-cover rounded-[2.5rem] md:rounded-[5rem] shadow-2xl transition-transform duration-700 group-hover:-rotate-1" />
               <div className="absolute -bottom-6 md:-bottom-10 -left-6 md:-left-10 bg-[#ff9500] p-8 md:p-12 rounded-[2rem] md:rounded-[3.5rem] shadow-2xl text-white max-w-[280px] md:max-w-xs group-hover:-translate-y-4 transition-transform">
                  <h4 className="text-xl md:text-2xl font-black mb-4 italic-serif">Promoting local communities.</h4>
                  <p className="text-xs md:text-sm font-bold opacity-80 leading-relaxed">We bring village culture directly to those who want peace and relaxation.</p>
               </div>
            </div>
         </div>
      </section>

      {/* Seamless Travel Section */}
      <section className="py-16 md:py-32 px-6 md:px-8 max-w-[1440px] mx-auto text-center">
        <h2 className="text-4xl md:text-6xl font-black mb-12 md:mb-16 tracking-tight">Stay at our top unique properties</h2>
        
        {/* Experience Tabs - Responsive Scroll */}
        <div className="flex md:inline-flex bg-white/40 p-2 rounded-full mb-12 md:20 gap-2 border border-white/20 backdrop-blur-sm overflow-x-auto no-scrollbar max-w-full">
          {['Homestays', 'Villas', 'Glamping', 'Farms'].map((tab) => (
            <button
              key={tab}
              onClick={() => setActiveTab(tab)}
              className={cn(
                "px-8 md:px-14 py-4 md:py-5 rounded-full text-xs md:sm font-bold transition-all whitespace-nowrap",
                activeTab === tab ? "bg-white shadow-xl text-black" : "text-black/50 hover:text-black"
              )}
            >
              {tab}
            </button>
          ))}
        </div>

        {/* Property Grid - Stacks on Mobile */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 md:gap-8 mb-20 md:mb-32">
          {[
            { name: "Kerala Farm stay", loc: "Munnar", price: "$21", img: "/properties/mist-valley-hero.jpg" },
            { name: "Bamboo Cottage", loc: "Wayanad", price: "$25", img: "/images/homestay-interior.jpg" },
            { name: "Heritage Haveli", loc: "Jaipur", price: "$48", img: "/properties/terracotta-home-hero.jpg" }
          ].map((item, i) => (
            <div key={i} className="bg-white rounded-[2.5rem] md:rounded-[4rem] p-4 flex flex-col gap-4 md:gap-6 group cursor-pointer shadow-sm hover:shadow-2xl transition-all duration-500">
              <div className="aspect-[4/3] rounded-[2rem] md:rounded-[3.2rem] overflow-hidden">
                 <img src={item.img} className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-1000" alt={item.name} />
              </div>
              <div className="px-4 md:px-6 pb-6 md:pb-8 text-left">
                 <h3 className="font-black text-xl md:text-2xl mb-1 tracking-tight">{item.name}</h3>
                 <p className="text-xs font-bold text-[#ff9500] mb-4 md:mb-6 flex items-center gap-1">📍 <span>{item.loc}</span></p>
                 <div className="flex items-center justify-between">
                    <div className="flex gap-1">
                      {[...Array(5)].map((_, i) => <Star key={i} size={14} className="fill-[#ff9500] text-[#ff9500]" />)}
                    </div>
                    <span className="text-2xl md:text-4xl font-black italic tracking-tighter">{item.price}</span>
                 </div>
              </div>
            </div>
          ))}

          {/* Activity Callout */}
          <div className="bg-[#ff9500] rounded-[2.5rem] md:rounded-[4rem] p-8 md:p-12 flex flex-col justify-between text-white text-left relative overflow-hidden group shadow-xl h-[350px] md:h-auto">
            <div className="relative z-10 transition-all duration-500 group-hover:translate-x-2">
              <h3 className="text-4xl md:text-6xl font-black mb-4 md:mb-6 leading-none">Activity</h3>
              <p className="text-base md:text-lg font-bold opacity-80 leading-snug max-w-[220px]">Local cuisine, traditional songs, and rural experiences.</p>
            </div>
            <div className="self-end relative z-10">
               <div className="w-16 md:w-20 h-16 md:h-20 bg-white rounded-full flex items-center justify-center text-[#ff9500] group-hover:scale-110 transition-all duration-500 shadow-2xl">
                  <ArrowUpRight size={32} />
               </div>
            </div>
            <div className="absolute -bottom-20 -right-10 w-80 h-80 bg-white/20 rounded-full blur-3xl group-hover:bg-white/30 transition-all duration-1000" />
          </div>
        </div>

        {/* Stats Grid - 2x2 on Mobile */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-8 md:gap-12 text-left bg-white p-8 md:p-20 rounded-[3rem] md:rounded-[5rem] shadow-sm">
           {[
             { val: "254", label: "Bookings Weekly", icon: Users },
             { val: "12k+", label: "Happy Guests", icon: Star },
             { val: "172", label: "Awards Won", icon: Award },
             { val: "732", label: "New Places", icon: ShieldCheck }
           ].map((stat, i) => (
             <div key={i} className="space-y-2 md:space-y-4">
                <div className="w-10 h-10 md:w-12 md:h-12 bg-secondary rounded-xl md:rounded-2xl flex items-center justify-center text-[#ff9500]">
                   <stat.icon size={20} />
                </div>
                <div>
                   <h5 className="text-3xl md:text-5xl font-black tracking-tighter mb-1">{stat.val}</h5>
                   <p className="text-[9px] md:text-[10px] font-black uppercase tracking-widest opacity-40 leading-tight">{stat.label}</p>
                </div>
             </div>
           ))}
        </div>
      </section>

      {/* Top Trending Destinations */}
      <section className="bg-[#0a0a0a] text-white py-16 md:py-32 px-4 md:px-8 overflow-hidden rounded-[3rem] md:rounded-[6rem] mx-2 md:mx-4 mb-20 md:mb-32 group">
        <div className="max-w-[1440px] mx-auto relative">
          <h2 className="text-[clamp(4rem,15vw,12rem)] font-black leading-none mb-12 md:mb-24 tracking-tighter opacity-10 uppercase transition-opacity group-hover:opacity-20 text-center md:text-left">
            Explore India
          </h2>
          
          <div className="absolute top-[5%] md:top-[10%] left-0 right-0 md:right-auto text-3xl md:text-7xl font-black z-10 pointer-events-none italic-serif text-[#ff9500] text-center md:text-left">Top Destinations</div>

          <div className="grid grid-cols-1 md:grid-cols-4 gap-6 md:gap-8 text-black mt-8 md:mt-0">
            {/* Why Choose Us Highlight */}
            <div className="md:col-span-2 bg-[#ff9500] rounded-[2.5rem] md:rounded-[5rem] p-10 md:p-16 flex flex-col justify-between items-start text-white relative group overflow-hidden h-auto md:h-[700px] shadow-2xl">
               <div className="relative z-10">
                  <h3 className="text-4xl md:text-7xl font-black mb-8 leading-none tracking-tighter">Why Us?</h3>
                  <div className="space-y-6 md:space-y-10 mt-6 md:mt-12">
                     <div className="flex gap-4 md:gap-6 items-start">
                        <div className="w-10 h-10 md:w-12 md:h-12 bg-white/20 rounded-xl md:rounded-2xl flex items-center justify-center shrink-0">
                           <Users className="text-white" size={20} />
                        </div>
                        <div>
                           <p className="text-xl md:text-2xl font-black mb-1 md:mb-2">24/7 Support</p>
                           <p className="text-xs md:text-sm font-bold opacity-70">Personalized help whenever you need it.</p>
                        </div>
                     </div>
                     <div className="flex gap-4 md:gap-6 items-start">
                        <div className="w-10 h-10 md:w-12 md:h-12 bg-white/20 rounded-xl md:rounded-2xl flex items-center justify-center shrink-0">
                           <Award className="text-white" size={20} />
                        </div>
                        <div>
                           <p className="text-xl md:text-2xl font-black mb-1 md:mb-2">Exclusive Offers</p>
                           <p className="text-xs md:text-sm font-bold opacity-70">Discounts and perks with every stay.</p>
                        </div>
                     </div>
                     <div className="flex gap-4 md:gap-6 items-start">
                        <div className="w-10 h-10 md:w-12 md:h-12 bg-white/20 rounded-xl md:rounded-2xl flex items-center justify-center shrink-0">
                           <ShieldCheck className="text-white" size={20} />
                        </div>
                        <div>
                           <p className="text-xl md:text-2xl font-black mb-1 md:mb-2">Secure Payment</p>
                           <p className="text-xs md:text-sm font-bold opacity-70">Flexible and safe methods built in.</p>
                        </div>
                     </div>
                  </div>
               </div>
            </div>

            {/* Destination Cards */}
            {[
              { name: "Kerala", label: "Munnar", img: "/properties/mist-valley-hero.jpg" },
              { name: "Rajasthan", label: "Jaipur", img: "/properties/terracotta-home-hero.jpg" },
              { name: "Uttarakhand", label: "Rishikesh", img: "/images/hero-bedroom.jpg" },
              { name: "Goa", label: "Coastal", img: "/images/homestay-interior.jpg" }
            ].map((dest, i) => (
              <div key={i} className="bg-white rounded-[2.5rem] md:rounded-[5rem] p-4 md:p-5 flex flex-col gap-4 md:gap-6 group cursor-pointer h-[400px] md:h-[500px] shadow-xl hover:shadow-2xl transition-all duration-500">
                <div className="h-[75%] rounded-[2rem] md:rounded-[4rem] overflow-hidden relative">
                   <img src={dest.img} className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-1000" />
                   <div className="absolute top-4 right-4 md:top-6 md:right-6 w-10 md:w-12 h-10 md:h-12 bg-white rounded-full flex items-center justify-center text-[#ff9500] shadow-xl group-hover:rotate-45 transition-transform">
                      <ArrowUpRight size={20} />
                   </div>
                </div>
                <div className="px-6 pb-6 md:pb-10 text-left">
                   <h3 className="font-black text-2xl md:text-4xl mb-1 tracking-tighter">{dest.name}</h3>
                   <p className="text-[9px] md:text-[10px] font-bold text-[#ff9500] tracking-widest uppercase">{dest.label}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Tips & Articles Section */}
      <section className="py-16 md:py-24 px-6 md:px-8 max-w-[1440px] mx-auto">
         <div className="flex flex-col md:flex-row items-start md:items-end justify-between mb-12 md:mb-20 gap-6">
            <div>
               <p className="text-[10px] font-black uppercase tracking-[0.5em] text-[#ff9500] mb-4 md:mb-6">Discovery</p>
               <h2 className="text-5xl md:text-7xl font-black tracking-tighter leading-none">Tips & Articles</h2>
            </div>
            <button className="flex items-center gap-4 text-xs font-black uppercase tracking-widest hover:text-[#ff9500] transition-colors border-b-2 border-black pb-2">View All <ChevronRight size={16} /></button>
         </div>

         <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8 md:gap-12">
            {[
              { title: "Top 10 Tips for Booking Authentic Homestays", author: "Priya Sharma", tag: "Homestays", img: "/properties/coffee-farm-hero.jpg" },
              { title: "Best Cultural Homestays Worldwide", author: "Rahul Verma", tag: "Culture", img: "/properties/mist-valley-hero.jpg" },
              { title: "How to Plan a Perfect Homestay Vacation", author: "Anita Desai", tag: "Travel", img: "/images/homestay-interior.jpg" }
            ].map((post, i) => (
              <div key={i} className={cn("group cursor-pointer", i === 2 ? "sm:hidden lg:block" : "")}>
                 <div className="aspect-[16/10] rounded-[2rem] md:rounded-[3.5rem] overflow-hidden mb-6 md:mb-8 shadow-xl">
                    <img src={post.img} className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700" alt={post.title} />
                 </div>
                 <div className="flex gap-4 items-center mb-4 md:mb-6">
                    <div className="bg-[#ff9500]/10 text-[#ff9500] px-3 md:px-4 py-1.5 rounded-full text-[9px] md:text-[10px] font-black uppercase tracking-widest">{post.tag}</div>
                    <span className="text-[9px] md:text-[10px] font-bold opacity-30 uppercase tracking-widest">Aug 2025</span>
                 </div>
                 <h3 className="text-2xl md:text-3xl font-black tracking-tight leading-tight group-hover:text-[#ff9500] transition-colors mb-4">{post.title}</h3>
                 <p className="text-[10px] font-bold opacity-40 uppercase tracking-widest">By, {post.author}</p>
              </div>
            ))}
         </div>
      </section>

      {/* Video Discovery Section */}
      <section className="py-24 md:py-48 flex flex-col items-center text-center px-4 max-w-[1440px] mx-auto bg-white rounded-[4rem] md:rounded-[8rem] shadow-sm mb-20 md:mb-32">
        <p className="text-xl md:text-3xl font-black mb-6 md:mb-8 tracking-tight">Village Culture on</p>
        <h2 className="text-[clamp(4rem,20vw,18rem)] leading-[0.6] font-black tracking-tighter mb-16 md:mb-24 uppercase">TripTay</h2>
        
        <div className="relative w-full max-w-[500px] aspect-[9/16] rounded-[3rem] md:rounded-[5rem] overflow-hidden shadow-2xl bg-black transition-transform duration-700 hover:scale-[1.02]">
           <img src="/images/homestay-interior.jpg" className="w-full h-full object-cover opacity-90 transition-transform duration-1000 group-hover:scale-110" />
           <div className="absolute right-6 md:right-8 bottom-24 md:bottom-32 flex flex-col gap-6 md:gap-8 items-center z-20">
              <div className="relative">
                 <div className="w-12 h-12 md:w-16 md:h-16 rounded-full border-[3px] border-white overflow-hidden shadow-2xl">
                    <img src="/images/placeholder-user.jpg" className="w-full h-full object-cover" />
                 </div>
                 <div className="absolute -bottom-2 md:-bottom-3 translate-x-1/2 right-1/2 w-6 h-6 md:w-7 md:h-7 bg-[#ff9500] rounded-full flex items-center justify-center text-white text-md md:text-xl font-black shadow-xl">+</div>
              </div>
              <div className="flex flex-col items-center"><Heart className="fill-white text-white" size={32} /><span className="text-[10px] font-black mt-1 text-white">1.3M</span></div>
              <div className="flex flex-col items-center"><MessageCircle className="fill-white text-white" size={32} /><span className="text-[10px] font-black mt-1 text-white">10.7K</span></div>
           </div>
           <div className="absolute bottom-10 left-6 md:left-8 right-20 text-left z-20">
              <p className="text-white font-black text-lg md:text-xl mb-1 md:mb-2 tracking-tight">@TripTay_Rural</p>
              <p className="text-white/80 text-xs md:text-sm font-bold line-clamp-2 md:line-clamp-none leading-relaxed">Does a city dweller ever get to experience the fragrance of the soil? #RuralTourism</p>
           </div>
        </div>
      </section>

      {/* Massive Brand Footer */}
      <footer className="py-24 md:py-48 bg-[#111] text-[#fff] px-6 md:px-8 overflow-hidden rounded-t-[5rem] md:rounded-t-[10rem]">
        <div className="max-w-[1440px] mx-auto">
           <div className="flex flex-col md:flex-row justify-between mb-20 md:mb-40 gap-16 md:gap-20">
              <div className="max-w-xl">
                 <div className="flex items-center gap-4 mb-6 md:mb-10 group cursor-pointer">
                    <div className="w-10 h-10 md:w-12 md:h-12 bg-[#ff9500] rounded-xl md:rounded-2xl flex items-center justify-center text-white text-xl font-black shadow-lg">✓</div>
                    <span className="text-4xl md:text-6xl font-black tracking-tighter uppercase">TripTay</span>
                 </div>
                 <p className="text-xl md:text-3xl font-black italic-serif opacity-70 leading-relaxed mb-10 md:mb-12">
                   Connecting tourists to rural homestays and homestay owners to tourists across the world.
                 </p>
                 <div className="flex flex-wrap gap-6 md:gap-10 text-[9px] md:text-[10px] font-black uppercase tracking-[0.4em] opacity-40">
                    <p>Indore</p>
                    <p>wecare@triptay.com</p>
                    <p>+91 6264036687</p>
                 </div>
              </div>

              <div className="grid grid-cols-2 gap-12 md:gap-20">
                 <div className="space-y-6 md:space-y-8">
                    <p className="text-[9px] md:text-[10px] font-black uppercase tracking-[0.4em] text-[#ff9500]">Explore</p>
                    <ul className="space-y-4 md:space-y-5 text-lg md:text-xl font-black tracking-tight">
                       <li className="hover:text-[#ff9500] transition-colors cursor-pointer underline underline-offset-8">About Us</li>
                       <li className="hover:text-[#ff9500] transition-colors cursor-pointer underline underline-offset-8">Career</li>
                       <li className="hover:text-[#ff9500] transition-colors cursor-pointer underline underline-offset-8">Services</li>
                    </ul>
                 </div>
                 <div className="space-y-6 md:space-y-8">
                    <p className="text-[9px] md:text-[10px] font-black uppercase tracking-[0.4em] text-[#ff9500]">Legal</p>
                    <ul className="space-y-4 md:space-y-5 text-lg md:text-xl font-black tracking-tight">
                       <li className="hover:text-[#ff9500] transition-colors cursor-pointer underline underline-offset-8">Privacy</li>
                       <li className="hover:text-[#ff9500] transition-colors cursor-pointer underline underline-offset-8">Terms</li>
                       <li className="hover:text-[#ff9500] transition-colors cursor-pointer underline underline-offset-8">Refund</li>
                    </ul>
                 </div>
              </div>
           </div>

           <div className="relative flex items-center justify-center py-10 md:py-20 border-t border-white/10">
             <h2 className="text-[4rem] sm:text-[10rem] md:text-[25rem] leading-none font-black tracking-tighter text-white uppercase select-none opacity-5">
               TripTay
             </h2>
             <div className="absolute top-[35%] md:top-[40%] right-0">
                <div className="w-32 h-32 sm:w-56 sm:h-56 md:w-80 md:h-80 bg-[#ff9500] rounded-full flex items-center justify-center text-white hover:scale-110 transition-transform duration-700 shadow-2xl cursor-pointer">
                   <ArrowUpRight size={80} strokeWidth={3} className="sm:size-[150px] md:size-[220px]" />
                </div>
             </div>
           </div>
           
           <div className="w-full pt-10 md:pt-16 flex flex-col md:flex-row items-center justify-between gap-6 text-[9px] md:text-[10px] font-black uppercase tracking-[0.3em] opacity-30 text-center md:text-left">
              <p>© 2025 All Right Reserved by Triptay</p>
              <p>Developed By India Websoft</p>
           </div>
        </div>
      </footer>
    </main>
  );
}
