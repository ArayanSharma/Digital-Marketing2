import React, { useState, useEffect, useRef } from 'react'
import HeroBanner from '../Components/HeroBanner'
import AwardsSection from '../Components/AwardsSection'
import Statistics from '../Components/Statistics'

import ServicesSection from '../Components/ServicesSection'
import Card from '../Components/Card'
import img from "../assets/google.webp"
import FAQ from './FAQ'
import MissionSection from '../Components/Mission'
import ReviewFrom from '../Components/ReviewFrom'
import Portfolio from '../Components/Portfolio'
import Blogc from '../Components/Blogc'


const mediaLogos = [
  {
    name: "indiatoday",
    el: (
      <div className="flex items-center gap-1">
        <span className="text-2xl font-black text-gray-800 tracking-tight">indiatoday</span>
        <span className="bg-red-600 text-white text-xs font-black px-1.5 py-0.5 rounded-sm">in</span>
      </div>
    ),
  },
  {
    name: "The Telegraph",
    el: (
      <span className="text-2xl font-serif font-bold text-gray-900 italic tracking-tight">
        The Telegraph
      </span>
    ),
  },
  {
    name: "siliconindia",
    el: (
      <div className="flex items-center">
        <span className="text-2xl font-black text-gray-800">silicon</span>
        <span className="text-2xl font-black text-red-600">india</span>
      </div>
    ),
  },
  {
    name: "mid-day",
    el: (
      <div className="flex items-center gap-0.5">
        <span className="text-3xl font-black text-blue-600 tracking-tight">mid</span>
        <span className="text-3xl font-black text-gray-400">·</span>
        <span className="text-3xl font-black text-blue-600 tracking-tight">day</span>
      </div>
    ),
  },
]




const steps = [
  {
    num: "01",
    label: "Analysis",
    color: "#4CAF50",
    offset: "-translate-y-6",
    icon: (
      <svg viewBox="0 0 60 60" className="w-14 h-14">
        <rect x="10" y="8" width="32" height="40" rx="3" fill="white" opacity="0.9" />
        <rect x="14" y="14" width="20" height="3" rx="1" fill="#4CAF50" />
        <rect x="14" y="20" width="16" height="2" rx="1" fill="#90CAF9" />
        <rect x="14" y="25" width="18" height="2" rx="1" fill="#90CAF9" />
        <rect x="14" y="30" width="14" height="2" rx="1" fill="#90CAF9" />
        <circle cx="40" cy="40" r="10" fill="none" stroke="white" strokeWidth="2.5" />
        <line x1="47" y1="47" x2="53" y2="53" stroke="white" strokeWidth="3" strokeLinecap="round" />
      </svg>
    ),
  },
  {
    num: "02",
    label: "Design",
    color: "#FFC107",
    offset: "translate-y-6",
    icon: (
      <svg viewBox="0 0 60 60" className="w-14 h-14">
        <circle cx="30" cy="26" r="14" fill="none" stroke="white" strokeWidth="2.5" />
        <path d="M30 12 L30 8 M30 44 L30 40" stroke="white" strokeWidth="2" strokeLinecap="round" />
        <path d="M30 30 L30 22" stroke="white" strokeWidth="3" strokeLinecap="round" />
        <circle cx="30" cy="30" r="2.5" fill="white" />
        <path d="M22 48 Q30 52 38 48" stroke="#FFC107" strokeWidth="2" fill="none" strokeLinecap="round" />
        <line x1="26" y1="50" x2="26" y2="54" stroke="white" strokeWidth="2" strokeLinecap="round" />
        <line x1="34" y1="50" x2="34" y2="54" stroke="white" strokeWidth="2" strokeLinecap="round" />
        <path d="M18 20 L12 16 M42 20 L48 16" stroke="white" strokeWidth="1.5" strokeLinecap="round" />
      </svg>
    ),
  },
  {
    num: "03",
    label: "Development",
    color: "#5B9BD5",
    offset: "-translate-y-6",
    icon: (
      <svg viewBox="0 0 60 60" className="w-14 h-14">
        <circle cx="30" cy="30" r="16" fill="none" stroke="white" strokeWidth="2.5" />
        <circle cx="30" cy="30" r="8" fill="none" stroke="white" strokeWidth="2" />
        <path d="M30 14 L30 22 M30 38 L30 46" stroke="white" strokeWidth="2" strokeLinecap="round" />
        <path d="M14 30 L22 30 M38 30 L46 30" stroke="white" strokeWidth="2" strokeLinecap="round" />
        <path d="M36 40 Q44 32 40 22" stroke="white" strokeWidth="2.5" strokeLinecap="round" fill="none" />
        <polygon points="40,20 45,26 38,25" fill="white" />
      </svg>
    ),
  },
  {
    num: "04",
    label: "Live",
    color: "#1a1a1a",
    offset: "translate-y-6",
    icon: (
      <svg viewBox="0 0 60 60" className="w-14 h-14">
        <circle cx="30" cy="28" r="10" fill="none" stroke="white" strokeWidth="2.5" />
        <line x1="30" y1="18" x2="30" y2="14" stroke="white" strokeWidth="2" strokeLinecap="round" />
        <line x1="30" y1="42" x2="30" y2="46" stroke="white" strokeWidth="2" strokeLinecap="round" />
        <line x1="20" y1="28" x2="16" y2="28" stroke="white" strokeWidth="2" strokeLinecap="round" />
        <line x1="44" y1="28" x2="40" y2="28" stroke="white" strokeWidth="2" strokeLinecap="round" />
        <rect x="22" y="44" width="5" height="10" rx="1" fill="#4CAF50" />
        <rect x="29" y="38" width="5" height="16" rx="1" fill="#FFC107" />
        <rect x="36" y="41" width="5" height="13" rx="1" fill="#5B9BD5" />
      </svg>
    ),
  },
]


const seoTabs = ["All", "Local SEO", "Citywise SEO", "Countrywise SEO"]

const seoCards = [
  {
    tabs: ["All", "Local SEO", "Citywise SEO"],
    logo: (
      <div className="flex items-center gap-3 mb-1">
        <div className="w-16 h-16 rounded border border-gray-200 overflow-hidden flex-shrink-0 bg-red-50 flex items-center justify-center">
          <svg viewBox="0 0 60 60" className="w-14 h-14">
            <rect width="60" height="60" fill="#fff5f5" />
            <text x="5" y="18" fontSize="7.5" fontWeight="bold" fill="#c0392b" fontFamily="Georgia,serif">Kamal Fine</text>
            <text x="6" y="36" fontSize="18" fontWeight="900" fill="#b91c1c" fontFamily="Georgia,serif" fontStyle="italic">Art</text>
            <text x="5" y="50" fontSize="7" fill="#555" fontFamily="serif">Institute</text>
          </svg>
        </div>
        <div>
          <p className="text-red-700 font-black text-base leading-snug">kamal Fine Art Institute</p>
          <p className="text-blue-500 text-xs mt-0.5">Kamalartinstitute.com</p>
        </div>
      </div>
    ),
    keywords: [
      "Painting Classes in Delhi",
      "Sketching Classes in Delhi",
      "Oil Painting Classes in Delhi",
      "Gouache Painting Classes in Delhi",
      "Acrylic Painting Classes in Delhi",
      "Portrait Painting Classes in Delhi",
      "Mandana Painting Classes in Delhi",
    ],
  },
  {
    tabs: ["All", "Local SEO", "Countrywise SEO"],
    logo: (
      <div className="flex items-center gap-3 mb-1">
        <div className="w-16 h-16 rounded border border-gray-200 overflow-hidden flex-shrink-0 bg-blue-50 flex items-center justify-center">
          <svg viewBox="0 0 60 60" className="w-14 h-14">
            <rect width="60" height="60" fill="#eff6ff" />
            <circle cx="30" cy="28" r="20" fill="none" stroke="#1e3a8a" strokeWidth="1.5" />
            <circle cx="30" cy="28" r="12" fill="none" stroke="#1e3a8a" strokeWidth="1" />
            <text x="30" y="24" textAnchor="middle" fontSize="6" fontWeight="bold" fill="#1e3a8a">S.P. ENTERPRISES</text>
            <text x="30" y="33" textAnchor="middle" fontSize="5.5" fill="#1d4ed8">MANUFACTURING</text>
            <text x="30" y="52" textAnchor="middle" fontSize="6" fill="#334155">Est. 2005</text>
          </svg>
        </div>
        <div>
          <p className="text-gray-900 font-black text-base leading-snug">SP Enterprise</p>
          <p className="text-blue-500 text-xs mt-0.5">Sp-enterprise.in</p>
        </div>
      </div>
    ),
    keywords: [
      "Round Ring Making Machine in Assam",
      "2D Wire Bending Machine in Rajasthan",
      "2D Wire Bending Machine in Haryana",
      "TMT Ring Making Machine in Andhra Pradesh",
      "Full Automatic Wire Bending Machine in Uttarakhand",
      "2D Wire Bending Machine in Kolkata",
      "Round Ring Making Machine in Haryana",
    ],
  },
  {
    tabs: ["All", "Citywise SEO"],
    logo: (
      <div className="flex items-center gap-3 mb-1">
        <div className="w-16 h-16 rounded border border-gray-200 overflow-hidden flex-shrink-0 bg-green-50 flex items-center justify-center">
          <svg viewBox="0 0 60 60" className="w-14 h-14">
            <rect width="60" height="60" fill="#f0fdf4" />
            <rect x="26" y="10" width="8" height="18" rx="2" fill="#16a34a" />
            <rect x="18" y="16" width="24" height="6" rx="2" fill="#16a34a" />
            <text x="30" y="42" textAnchor="middle" fontSize="7.5" fontWeight="bold" fill="#15803d">MediCare</text>
            <text x="30" y="52" textAnchor="middle" fontSize="7" fill="#166534">Clinic</text>
          </svg>
        </div>
        <div>
          <p className="text-green-700 font-black text-base leading-snug">MediCare Clinic</p>
          <p className="text-blue-500 text-xs mt-0.5">medicareclinic.in</p>
        </div>
      </div>
    ),
    keywords: [
      "Best Doctor in Delhi",
      "Skin Specialist in Noida",
      "Dermatologist in Gurgaon",
      "Hair Treatment in Delhi",
      "Laser Treatment Clinic Delhi",
      "Acne Treatment in Noida",
      "Skin Care Clinic in Faridabad",
    ],
  },
  {
    tabs: ["All", "Countrywise SEO"],
    logo: (
      <div className="flex items-center gap-3 mb-1">
        <div className="w-16 h-16 rounded border border-gray-200 overflow-hidden flex-shrink-0 bg-orange-50 flex items-center justify-center">
          <svg viewBox="0 0 60 60" className="w-14 h-14">
            <rect width="60" height="60" fill="#fff7ed" />
            <circle cx="30" cy="28" r="18" fill="none" stroke="#ea580c" strokeWidth="1.5" />
            <text x="30" y="25" textAnchor="middle" fontSize="7" fontWeight="bold" fill="#c2410c">Global</text>
            <text x="30" y="34" textAnchor="middle" fontSize="7" fontWeight="bold" fill="#c2410c">Traders</text>
            <text x="30" y="52" textAnchor="middle" fontSize="6" fill="#78350f">globaltraders.co.in</text>
          </svg>
        </div>
        <div>
          <p className="text-orange-700 font-black text-base leading-snug">Global Traders Co.</p>
          <p className="text-blue-500 text-xs mt-0.5">globaltraders.co.in</p>
        </div>
      </div>
    ),
    keywords: [
      "Steel Pipes Manufacturer India",
      "Iron Rod Supplier in India",
      "Stainless Steel Exporter India",
      "Mild Steel Dealer in Mumbai",
      "Alloy Steel Manufacturer India",
      "GI Pipe Supplier in Delhi",
      "MS Plate Exporter India",
    ],
  },
]





function SEOCard({ card }) {
  return (
    <div className="bg-white rounded-xl shadow-lg overflow-hidden border border-gray-200">
      <div className="px-5 pt-4 pb-2">{card.logo}</div>
      <table className="w-full text-xs">
        <thead>
          <tr>
            <th className="py-2 px-4 text-center text-gray-500 font-semibold bg-gray-50 border-y border-gray-200">
              Keyword
            </th>
            <th className="py-2 px-3 text-center text-gray-500 font-semibold bg-yellow-50 border-y border-gray-200 whitespace-nowrap">
              Ranking
            </th>
            <th className="py-2 px-3 text-center text-gray-500 font-semibold bg-yellow-50 border-y border-gray-200 whitespace-nowrap">
              Search Engine
            </th>
          </tr>
        </thead>
        <tbody>
          {card.keywords.map((kw, i) => (
            <tr key={i} className="border-b border-gray-100 last:border-0">
              <td className="py-1.5 px-4 text-gray-600 text-center">{kw}</td>
              <td className="py-1.5 px-3 text-center text-gray-700 font-medium bg-yellow-50/30 whitespace-nowrap">
                1st Page
              </td>
              <td className="py-1.5 px-3 text-center bg-yellow-50/30 whitespace-nowrap">
                <span className="text-blue-600 font-semibold">google.co.in</span>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  )
}


function SEOPortfolio() {
  const [activeTab, setActiveTab] = useState("All")
  const filtered = seoCards.filter((c) => c.tabs.includes(activeTab))
  const visible = filtered.slice(0, 2)

  
  return (
    <section className="bg-black py-16 px-6 text-center">
      <h2 className="text-white text-2xl font-black mb-4">Our SEO Portfolio!</h2>
      <p className="text-white font-bold text-base max-w-3xl mx-auto leading-relaxed mb-3">
        There's no denying that more than 70% of customers search on search engines to find reliable
        local stores or products for shopping since the ease of e-commerce establishment. Leveraging
        this truth, one can set up an online business and opt for various trending yet productive
        marketing &amp; promotional strategies, SEO being one to influence their customers and expand
        their market.
      </p>
      <p className="text-gray-400 text-sm max-w-2xl mx-auto leading-relaxed mb-8">
        Here is how the Best Digital Marketing Agency In India, Digital Marketing King has helped
        many start-ups and leading organisations attain their business goals in different aspects.
        They've got what they desired, have you?
      </p>

      
      <div className="flex items-center justify-center gap-1.5 mb-8">
        <div className="h-0.5 w-10 bg-yellow-500 rounded-full" />
        <div className="h-0.5 w-3 bg-yellow-400 rounded-full" />
        <div className="h-0.5 w-3 bg-yellow-400 rounded-full" />
      </div>


      <div className="max-w-4xl mx-auto mb-6">
        <div className="flex border-b border-gray-700">
          {seoTabs.map((tab) => (
            <button
              key={tab}
              onClick={() => setActiveTab(tab)}
              className={`px-5 py-2.5 text-sm font-semibold transition-all duration-200 border-b-2 -mb-px ${
                activeTab === tab
                  ? "bg-white text-black border-transparent"
                  : "text-gray-300 border-transparent hover:text-white"
              }`}
            >
              {tab}
            </button>
          ))}
        </div>
      </div>

     
      <div className="max-w-4xl mx-auto grid grid-cols-1 md:grid-cols-2 gap-6 mb-10">
        {visible.length > 0 ? (
          visible.map((card, i) => <SEOCard key={i} card={card} />)
        ) : (
          <p className="text-gray-500 col-span-2 py-10">No portfolios for this category yet.</p>
        )}
      </div>

      
      <button className="bg-yellow-400 hover:bg-yellow-300 text-black font-bold px-10 py-3 rounded-full text-sm transition-all duration-200 shadow-lg hover:shadow-yellow-400/30 hover:-translate-y-0.5 active:translate-y-0">
        VIEW MORE ..
      </button>
    </section>
  )
}


function FeaturedCarousel() {
  const [active, setActive] = useState(0)
  const total = 3

  useEffect(() => {
    const t = setInterval(() => setActive((p) => (p + 1) % total), 3500)
    return () => clearInterval(t)
  }, [total])

  return (
    <div className="relative overflow-hidden">
      <div className="flex">
        <div className="min-w-full flex gap-4 justify-center px-4">
          {mediaLogos.map((logo) => (
            <div
              key={logo.name}
              className="bg-white rounded-lg flex items-center justify-center px-8 py-5 shadow-sm hover:shadow-md transition-shadow duration-200 min-w-[180px]"
              style={{ border: "1px solid #e5e7eb" }}
            >
              {logo.el}
            </div>
          ))}
        </div>
      </div>
      <div className="flex justify-center gap-2 mt-6">
        {[0, 1, 2].map((i) => (
          <button
            key={i}
            onClick={() => setActive(i)}
            className="rounded-full transition-all duration-300"
            style={{
              width: i === active ? 20 : 8,
              height: 8,
              backgroundColor: i === active ? "#fff" : "rgba(255,255,255,0.4)",
            }}
          />
        ))}
      </div>
    </div>
  )
}


function useCountUp(to, duration = 1200, active = false) {
  const [val, setVal] = useState(0)
  useEffect(() => {
    if (!active) return
    let start = null
    const step = (ts) => {
      if (!start) start = ts
      const p = Math.min((ts - start) / duration, 1)
      setVal(+(to * p).toFixed(1))
      if (p < 1) requestAnimationFrame(step)
      else setVal(to)
    }
    requestAnimationFrame(step)
  }, [active, to, duration])
  return val
}


const orbitAngles = [0, 72, 144, 216, 288]


function StatCard({ icon, label, value, delay, visible }) {
  const num = useCountUp(parseFloat(value), 1300, visible)
  return (
    <div
      className="flex flex-col items-center"
      style={{
        opacity: visible ? 1 : 0,
        transform: visible ? "translateY(0)" : "translateY(28px)",
        transition: `opacity .6s ease ${delay}ms, transform .6s ease ${delay}ms`,
      }}
    >
      <div className="relative w-[96px] h-[96px] flex items-center justify-center mb-3">
        {orbitAngles.map((deg, i) => {
          const rad = (deg * Math.PI) / 180
          const R = 46
          const x = 48 + R * Math.sin(rad)
          const y = 48 - R * Math.cos(rad)
          return (
            <span
              key={i}
              className="absolute w-[5px] h-[5px] rounded-full bg-[#7dd8ef]"
              style={{ left: x - 2.5, top: y - 2.5 }}
            />
          )
        })}
        {[[-3, -3], [79, -5], [-5, 79], [79, 77]].map(([l, t], i) => (
          <span
            key={i}
            className="absolute text-[#7dd8ef] font-black text-[11px] leading-none select-none"
            style={{ left: l, top: t }}
          >
            +
          </span>
        ))}
        <div className="w-[72px] h-[72px] rounded-full bg-[#eaf7fc] border border-[#ade4f5] flex items-center justify-center z-10">
          {icon}
        </div>
        <span
          className="absolute w-[7px] h-[7px] rounded-full bg-[#ade4f5] border border-[#7dd8ef] z-10"
          style={{ right: 8, bottom: 8 }}
        />
      </div>
      <p className="text-[13px] font-bold text-gray-800 text-center leading-snug mb-1 whitespace-pre-line">
        {label}
      </p>
      <p className="text-[23px] font-extrabold text-[#f5a623]">{num}%</p>
    </div>
  )
}


function LaptopMockup() {
  return (
    <div className="relative w-[320px] flex-shrink-0">
      <div className="rounded-[10px] overflow-hidden border-[9px] border-[#ccc] shadow-2xl bg-white">
        
        
        <div className="bg-[#f0f0f0] h-[10px] flex items-center px-2 gap-1">
          <span className="w-[5px] h-[5px] rounded-full bg-[#ddd]" />
          <span className="w-[5px] h-[5px] rounded-full bg-[#ddd]" />
          <span className="w-[5px] h-[5px] rounded-full bg-[#ddd]" />
          <span className="flex-1 mx-2 h-[4px] bg-[#e8e8e8] rounded-sm" />
        </div>
       
       
        <div className="bg-[#3a9e56] px-2 py-[4px] flex items-center gap-1">
          <div className="flex items-center gap-[3px]">
            <div className="w-[12px] h-[12px] bg-white rounded-[2px] flex items-center justify-center">
              <span className="text-[#3a9e56] font-black" style={{ fontSize: 7 }}>☰</span>
            </div>
            <span className="text-white font-extrabold" style={{ fontSize: 8 }}>Your logo</span>
          </div>
          <div className="flex gap-[6px] ml-1">
            {["HOME", "MEN ▾", "WOMEN ▾", "ELECTRONICS", "BABY & KIDS ▾", "HOME & FURNITURE ▾"].map((n) => (
              <span key={n} className="text-white/80 font-semibold" style={{ fontSize: 6 }}>{n}</span>
            ))}
          </div>
          <div className="ml-auto flex items-center gap-[6px]">
            <span className="text-white/70" style={{ fontSize: 6 }}>Login Or Signup</span>
            <span className="text-white" style={{ fontSize: 9 }}>🛒</span>
          </div>
        </div>
        
        
        <div
          className="relative h-[92px] flex items-center px-4 overflow-hidden"
          style={{ background: "linear-gradient(90deg,#1c1c1c 0%,#4a4a4a 55%,#888 100%)" }}
        >
          <div className="z-10">
            <p className="text-white font-black uppercase leading-tight tracking-wide" style={{ fontSize: 16 }}>
              MEN'S<br />CASUALS
            </p>
            <p className="text-white/50 uppercase tracking-widest mt-[3px]" style={{ fontSize: 5.5 }}>
              A GENTLEMAN'S GUIDE TO DRESSING
            </p>
            <span className="mt-[5px] text-white border border-white/30 px-[6px] py-[1px] inline-block" style={{ fontSize: 6.5 }}>
              SHOP NOW →
            </span>
          </div>
          <div className="absolute right-[52px] top-1/2 -translate-y-1/2 w-[25px] h-[17px] bg-red-600 rounded-[3px] flex items-center justify-center shadow z-10">
            <div style={{ width: 0, height: 0, borderTopWidth: 5, borderBottomWidth: 5, borderLeftWidth: 8, marginLeft: 2 }}
              className="border-t-transparent border-b-transparent border-l-white" />
          </div>
          <div className="absolute right-[3px] top-1/2 -translate-y-1/2 w-[16px] h-[16px] rounded-full border border-white/25 flex items-center justify-center z-10">
            <span className="text-white" style={{ fontSize: 8 }}>›</span>
          </div>
          <div className="absolute inset-y-0 right-0 w-[100px]"
            style={{ background: "linear-gradient(to left,rgba(110,110,110,0.45),transparent)" }} />
        </div>
        
        
        <div className="px-2 pt-[6px] pb-[8px] bg-white">
          <div className="flex items-center justify-between mb-[5px]">
            <span className="font-extrabold uppercase tracking-wide text-gray-700" style={{ fontSize: 7 }}>New Arrivals</span>
            <span className="bg-red-600 text-white px-2 py-[1px]" style={{ fontSize: 6.5 }}>VIEW ALL</span>
          </div>
          <div className="grid grid-cols-4 gap-[4px]">
            {[
              "linear-gradient(135deg,#fbc2cc,#f48fb1)",
              "linear-gradient(135deg,#d0d0d0,#909090)",
              "linear-gradient(135deg,#a8e6cf,#3fcf9f)",
              "linear-gradient(135deg,#ffe082,#fb8c00)",
            ].map((bg, i) => (
              <div key={i} className="h-[34px] rounded-[2px] relative overflow-hidden" style={{ background: bg }}>
                <span className="absolute top-[2px] right-[2px] w-[9px] h-[9px] rounded-full bg-white/70 flex items-center justify-center text-gray-400" style={{ fontSize: 5 }}>♡</span>
              </div>
            ))}
          </div>
        </div>
      </div>
      
      
      <div className="w-full h-[7px] bg-[#c0c0c0] rounded-b-[3px]" />
      <div className="h-[5px] bg-[#b0b0b0] rounded-full" style={{ width: "110%", marginLeft: "-5%", marginTop: "-1px" }} />
      
      
      <svg className="absolute pointer-events-none" style={{ bottom: -95, left: -220, width: 300, height: 130 }} viewBox="0 0 300 130">
        <path d="M285,12 Q220,55 165,50 Q100,44 60,110" fill="none" stroke="#b8860b" strokeWidth="2" strokeDasharray="5 7" opacity="0.65" />
        {[[285, 12], [220, 46], [165, 50], [110, 78], [60, 110]].map(([x, y], i) => (
          <circle key={i} cx={x} cy={y} r="5.5" fill="none" stroke="#b8860b" strokeWidth="1.5" opacity="0.7" />
        ))}
      </svg>
    </div>
  )
}


const StatIcons = {
  PageViews: () => (
    <svg viewBox="0 0 38 38" width="32" height="32" fill="none">
      <circle cx="13" cy="12" r="5" fill="#4bbde8" opacity=".55" />
      <circle cx="25" cy="12" r="5" fill="#4bbde8" opacity=".4" />
      <circle cx="19" cy="19" r="5" fill="#0ba8d4" />
      <rect x="5" y="25" width="28" height="5" rx="2.5" fill="#4bbde8" opacity=".35" />
      <rect x="8" y="23" width="22" height="5" rx="2.5" fill="#0ba8d4" opacity=".7" />
    </svg>
  ),
  CPA: () => (
    <svg viewBox="0 0 38 38" width="32" height="32" fill="none">
      <rect x="6" y="9" width="22" height="18" rx="2" fill="white" stroke="#4bbde8" strokeWidth="1.5" />
      <line x1="6" y1="15" x2="28" y2="15" stroke="#4bbde8" strokeWidth="1" />
      <text x="17" y="25" textAnchor="middle" fontSize="7.5" fontWeight="800" fill="#0ba8d4">CPA</text>
      <rect x="14" y="28" width="8" height="3" rx="1.5" fill="#4bbde8" />
    </svg>
  ),
  Organic: () => (
    <svg viewBox="0 0 38 38" width="32" height="32" fill="none">
      <rect x="6" y="7" width="16" height="21" rx="2" fill="white" stroke="#4bbde8" strokeWidth="1.5" />
      <line x1="9" y1="13" x2="18" y2="13" stroke="#4bbde8" strokeWidth="1.4" strokeLinecap="round" />
      <line x1="9" y1="17" x2="15" y2="17" stroke="#4bbde8" strokeWidth="1.4" strokeLinecap="round" />
      <circle cx="27" cy="25" r="7" fill="none" stroke="#0ba8d4" strokeWidth="2" />
      <line x1="32" y1="30" x2="35" y2="33" stroke="#0ba8d4" strokeWidth="2" strokeLinecap="round" />
    </svg>
  ),
  Bounce: () => (
    <svg viewBox="0 0 38 38" width="32" height="32" fill="none">
      <circle cx="28" cy="10" r="4" fill="none" stroke="#0ba8d4" strokeWidth="1.5" />
      <line x1="28" y1="14" x2="28" y2="20" stroke="#0ba8d4" strokeWidth="1.5" />
      <line x1="28" y1="20" x2="23" y2="26" stroke="#0ba8d4" strokeWidth="1.5" />
      <line x1="28" y1="20" x2="33" y2="26" stroke="#0ba8d4" strokeWidth="1.5" />
      <rect x="4" y="25" width="4" height="9" rx="1" fill="#4bbde8" />
      <rect x="11" y="19" width="4" height="15" rx="1" fill="#0ba8d4" />
      <rect x="18" y="14" width="4" height="20" rx="1" fill="#4bbde8" />
      <path d="M5 19 Q10 13 14 16 Q18 19 23 13" stroke="#f5a623" strokeWidth="1.5" fill="none" strokeLinecap="round" />
    </svg>
  ),
}

const STATS = [
  { Icon: StatIcons.PageViews, label: "Increased average\npage views",   value: 6.5 },
  { Icon: StatIcons.CPA,       label: "Increased Length of\neach visit", value: 7   },
  { Icon: StatIcons.Organic,   label: "Increased Organic\ntraffic",      value: 80  },
  { Icon: StatIcons.Bounce,    label: "Decreased Bounce\nRate",          value: 5.4 },
]



function SeoPartnerSection() {
  const ref = useRef(null)
  const [visible, setVisible] = useState(false)

  useEffect(() => {
    const obs = new IntersectionObserver(
      ([e]) => { if (e.isIntersecting) setVisible(true) },
      { threshold: 0.08 }
    )
    if (ref.current) obs.observe(ref.current)
    return () => obs.disconnect()
  }, [])

  return (
    <section
      ref={ref}
      className="relative w-full bg-white overflow-hidden"
      style={{ fontFamily: "'Nunito', sans-serif" }}
    >
      <style>{`@import url('https://fonts.googleapis.com/css2?family=Nunito:wght@400;600;700;800;900&display=swap');`}</style>

      
      
      <div className="max-w-[1100px] mx-auto px-8 pt-14 pb-4 flex flex-col lg:flex-row items-center justify-center gap-8 lg:gap-12">

     
     
        <div
          className="max-w-[440px] text-center lg:text-left flex-shrink-0"
          style={{
            opacity: visible ? 1 : 0,
            transform: visible ? "translateY(0)" : "translateY(24px)",
            transition: "opacity .7s ease .1s, transform .7s ease .1s",
          }}
        >
          <h2 className="text-[28px] lg:text-[30px] font-black text-gray-900 leading-tight mb-2">
            Choose Your SEO Partner<br />Wisely!
          </h2>
          <div className="flex items-center gap-[5px] mb-4 justify-center lg:justify-start">
            <span className="block w-[22px] h-[3px] rounded-full bg-[#e4a830]" />
            <span className="block w-[11px] h-[3px] rounded-full bg-[#f0c870]" />
          </div>
          <p className="text-[12.5px] text-gray-500 leading-[1.85] mb-5">
            We're SEO experts and are here to assist you with Digital Marketing in every nook and
            cranny. From planning to implementation and eventually attaining the coveted brand
            marketing results, Digital Marketing King is the Best Digital Marketing Agency In India
            and is always your 24x7 assistance. We've gained a robust reputation in the market by
            serving our customers with business-oriented results. Our company is committed to
            quality, fortitude and effectiveness. Give us a chance to strengthen your digital
            business and encounter a drastic yet plausible transformation on your own.
          </p>

        
        
          {[
            {
              icon: (
                <svg viewBox="0 0 20 20" width="15" height="15" fill="none">
                  <rect x="1" y="11" width="3.5" height="7" rx="1" fill="#4bbde8" />
                  <rect x="8" y="7" width="3.5" height="11" rx="1" fill="#0ba8d4" />
                  <rect x="15" y="3" width="3.5" height="15" rx="1" fill="#4bbde8" />
                  <path d="M2 6 Q7 2 10 5 Q13 8 18 3" stroke="#f5a623" strokeWidth="1.4" fill="none" strokeLinecap="round" />
                </svg>
              ),
              text: "55% growth in organic traffic",
            },
            {
              icon: (
                <svg viewBox="0 0 20 20" width="15" height="15" fill="none">
                  <circle cx="10" cy="10" r="8.5" fill="#fef3c7" stroke="#f59e0b" strokeWidth="1.5" />
                  <text x="10" y="14" textAnchor="middle" fontSize="9" fontWeight="900" fill="#d97706">1</text>
                </svg>
              ),
              text: "No. 1 rankings for multiple",
            },
          ].map(({ icon, text }, i) => (
            <div key={i} className={`flex items-center gap-3 justify-center lg:justify-start ${i < 1 ? "mb-3" : ""}`}>
              <div className="w-[33px] h-[33px] rounded-full border border-[#b8e8f7] bg-[#eaf7fc] flex items-center justify-center flex-shrink-0">
                {icon}
              </div>
              <span className="text-[12.5px] font-bold text-gray-700">{text}</span>
            </div>
          ))}
        </div>

       
       
        <div
          style={{
            opacity: visible ? 1 : 0,
            transform: visible ? "translateX(0)" : "translateX(32px)",
            transition: "opacity .7s ease .25s, transform .7s ease .25s",
          }}
        >
          <LaptopMockup />
        </div>
      </div>

     
     
      <div className="max-w-[900px] mx-auto px-8 pt-10 pb-16 grid grid-cols-2 md:grid-cols-4 gap-6 relative z-10">
        {STATS.map(({ Icon, label, value }, i) => (
          <StatCard
            key={i}
            icon={<Icon />}
            label={label}
            value={value}
            delay={180 + i * 110}
            visible={visible}
          />
        ))}
      </div>

     
     
      <svg
        className="absolute bottom-0 left-0 w-full pointer-events-none"
        style={{ height: 100, zIndex: 0 }}
        viewBox="0 0 1400 100"
        preserveAspectRatio="none"
      >
        <path
          d="M0,80 Q250,20 480,65 Q700,110 900,45 Q1100,0 1400,55"
          fill="none"
          stroke="#c8941a"
          strokeWidth="1.8"
          strokeDasharray="6 9"
          opacity="0.22"
        />
      </svg>
    </section>
  )
}


const Home = () => {
  return (
    <div>
      <HeroBanner />

      
      
   <section className="min-h-screen bg-white flex items-center px-6 md:px-16 py-16 overflow-hidden">
  <div className="max-w-7xl mx-auto grid lg:grid-cols-2 gap-16 items-center">


    <div className="relative group animate-fadeInLeft">

     
     
      <div className="absolute -inset-4 bg-yellow-40/20 blur-3xl rounded-[40px]"></div>


      <div className="absolute inset-0 border-2 border-yellow-400 rounded-[32px] animate-pulse"></div>

      <img
        src={img}
        alt="Google Premier Partner Certificate"
        className="
          relative
          w-full
          h-[500px]
          md:h-[600px]
        
          rounded-[32px]
          shadow-[0_20px_60px_rgba(0,0,0,0.25)]
        
         
        "
      />

     

     
    </div>


    <div className="text-black animate-fadeInRight">

  

      
      
      <h1 className="text-4xl md:text-6xl font-extrabold leading-tight mb-8">
        Welcome to
        <span className="block text-black mt-2">
          Digital Marketing King®
        </span>
      </h1>

     
     
      <p className="text-gray-600 text-lg leading-9 mb-10">
        Digital Marketing King is the Best Digital Marketing Agency In India and serves globally.
        We have been serving in business marketing & promotions for more than a decade and
        encompass a team of truly skilled & professional experts.

        <br />
        <br />

        With 360-degree digital marketing solutions, we serve a comprehensive range of IT services,
        including digital marketing, content management, web development, app development,
        UI/UX designing, and many more.

        <br />
        <br />

        We’re certain that our super-knowledgeable and reliable professionals will content you
        with advanced and high-end technological endeavours.
      </p>

    
    
      <div className="flex flex-wrap gap-5">

        <a
          href="/contact"
          className="
            bg-yellow-400
            text-black
            px-10
            py-4
            rounded-2xl
            font-bold
            tracking-wide
            shadow-xl
            hover:bg-yellow-300
            hover:scale-105
            transition-all
            duration-300
            animate-bounceSlow
          "
        >
          CONTACT US
        </a>

      </div>
    </div>

  </div>
</section>

      <AwardsSection />
      <Statistics />

      

      <ServicesSection />
     
      <Card />
      


      <div className="font-sans">


        <section className="bg-black py-14 px-6 text-center">
          <h2 className="text-white text-xl font-black tracking-widest uppercase mb-2">
            AS FEATURED IN:
          </h2>
          <p className="text-gray-400 text-sm mb-6">
            Since opening in 2011, we've had the privilege to Get featured by Various Media Houses.
          </p>
          <div className="w-16 h-0.5 bg-yellow-500 mx-auto mb-8 rounded-full" />
          <div className="max-w-3xl mx-auto">
            <FeaturedCarousel />
          </div>
        </section>


        <section className="bg-white py-20 px-6 text-center">
          <h2 className="text-3xl font-black text-gray-900 mb-2">Our Working Process</h2>
          <div className="w-16 h-0.5 bg-yellow-500 mx-auto mb-16 rounded-full" />
          <div className="max-w-4xl mx-auto relative flex items-center justify-center">
            <div className="absolute top-1/2 left-0 right-0 -translate-y-1/2 z-0 flex items-center px-8">
              <div className="w-full border-t-2 border-dashed border-gray-300" />
            </div>
            <div className="absolute left-0 top-1/2 -translate-y-1/2 w-3 h-3 rounded-full bg-yellow-500 z-10" />
            <div className="absolute right-0 top-1/2 -translate-y-1/2 z-10">
              <svg className="w-6 h-6 text-yellow-500" viewBox="0 0 24 24" fill="none">
                <path d="M13 7l5 5m0 0l-5 5m5-5H6" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
              </svg>
            </div>
            <div className="relative z-10 flex items-center justify-around w-full">
              {steps.map((step, i) => (
                <div key={step.num} className={`flex flex-col items-center gap-3 ${step.offset} transition-transform duration-300`}>
                  <div
                    className="rounded-full flex items-center justify-center shadow-lg hover:scale-105 transition-transform duration-300"
                    style={{
                      width: i === 1 || i === 3 ? 130 : 110,
                      height: i === 1 || i === 3 ? 130 : 110,
                      backgroundColor: step.color,
                      boxShadow: `0 8px 25px ${step.color}55`,
                    }}
                  >
                    {step.icon}
                  </div>
                  <p className="text-gray-700 font-semibold text-sm">
                    <span className="text-gray-500">{step.num}.</span> {step.label}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </section>
         <SEOPortfolio />
        

       
       
      <SeoPartnerSection />
       <Blogc/>
        <MissionSection />
        <FAQ/>
        <ReviewFrom />
        <Portfolio />

      </div>
    </div>
  )
}

export default Home