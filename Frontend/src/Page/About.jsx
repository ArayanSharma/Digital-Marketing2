import React, { useState, useEffect } from "react";


function AboutHeroBanner() {
  return (
    <div
      className="relative w-full overflow-hidden flex items-center justify-between"
      style={{ minHeight: 110, background: "linear-gradient(135deg,#f9c74f 0%,#ffd166 50%,#ffe29a 100%)" }}
    >
   
      <div className="relative w-[340px] h-[110px] flex-shrink-0 overflow-hidden">
       

        <svg className="absolute left-[80px] top-[2px]" width="100" height="108" viewBox="0 0 100 108" fill="none">
          <ellipse cx="50" cy="64" rx="22" ry="34" fill="white" opacity="0.75"/>
          <polygon points="50,6 68,46 32,46" fill="#ef4444" opacity="0.85"/>
          <polygon points="28,66 8,95 38,82" fill="#fb923c" opacity="0.8"/>
          <polygon points="72,66 92,95 62,82" fill="#fb923c" opacity="0.8"/>
          <circle cx="50" cy="60" r="10" fill="#60a5fa" opacity="0.9"/>
          <ellipse cx="50" cy="92" rx="9" ry="14" fill="#fbbf24" opacity="0.65"/>
        </svg>
       

        <svg className="absolute left-[5px] bottom-0" width="78" height="108" viewBox="0 0 78 108" fill="none">
          <circle cx="39" cy="20" r="16" fill="#fca5a5" opacity="0.85"/>
          <rect x="24" y="36" width="30" height="42" rx="7" fill="#a78bfa" opacity="0.8"/>
          <rect x="10" y="38" width="15" height="8" rx="4" fill="#a78bfa" opacity="0.6"/>
          <rect x="53" y="38" width="15" height="8" rx="4" fill="#a78bfa" opacity="0.6"/>
          <rect x="26" y="78" width="10" height="22" rx="5" fill="#7c3aed" opacity="0.65"/>
          <rect x="42" y="78" width="10" height="22" rx="5" fill="#7c3aed" opacity="0.65"/>
          

          <circle cx="33" cy="18" r="2" fill="#1f2937" opacity="0.5"/>
          <circle cx="45" cy="18" r="2" fill="#1f2937" opacity="0.5"/>
          <path d="M33 26 Q39 30 45 26" stroke="#1f2937" strokeWidth="1.5" fill="none" strokeLinecap="round" opacity="0.5"/>
        </svg>
      
        <div className="absolute top-[8px] left-[52px] w-2 h-2 rounded-full bg-white opacity-60"/>
        <div className="absolute top-[22px] left-[170px] w-1.5 h-1.5 rounded-full bg-white opacity-50"/>
      </div>

     
      <div className="flex-1 flex flex-col items-center justify-center z-10" style={{marginRight:220}}>
        <h1 className="text-[24px] font-black text-gray-900 tracking-wide">About us</h1>
        <nav className="flex items-center gap-2 mt-1">
          <a href="/" className="text-[13px] text-gray-700 font-medium hover:underline">Home</a>
          <span className="text-gray-500 text-[12px]">›</span>
          <span className="text-[13px] text-gray-800 font-semibold">About us</span>
        </nav>
      </div>

   
      <div className="absolute right-0 top-0 w-[380px] h-[110px] overflow-hidden pointer-events-none">
       
        <svg className="absolute right-[100px] top-[8px]" width="200" height="95" viewBox="0 0 200 95" fill="none">
         
          <rect x="0" y="8" width="90" height="60" rx="5" fill="white" opacity="0.55"/>
          <rect x="5" y="13" width="80" height="10" rx="2" fill="#3b82f6" opacity="0.35"/>
          <rect x="5" y="26" width="55" height="5" rx="2" fill="#e5e7eb" opacity="0.7"/>
          <rect x="5" y="34" width="70" height="5" rx="2" fill="#e5e7eb" opacity="0.7"/>
          <rect x="5" y="42" width="40" height="5" rx="2" fill="#e5e7eb" opacity="0.7"/>
          <rect x="5" y="50" width="60" height="5" rx="2" fill="#e5e7eb" opacity="0.7"/>
        
          <rect x="100" y="0" width="100" height="65" rx="5" fill="white" opacity="0.55"/>
          <rect x="107" y="5" width="86" height="12" rx="2" fill="#c4b5fd" opacity="0.45"/>
          <rect x="108" y="22" width="14" height="35" rx="2" fill="#60a5fa" opacity="0.55"/>
          <rect x="126" y="28" width="14" height="29" rx="2" fill="#93c5fd" opacity="0.55"/>
          <rect x="144" y="18" width="14" height="39" rx="2" fill="#60a5fa" opacity="0.55"/>
          <rect x="162" y="32" width="14" height="25" rx="2" fill="#93c5fd" opacity="0.55"/>
      
          <rect x="148" y="68" width="40" height="26" rx="4" fill="#ef4444" opacity="0.85"/>
          <polygon points="160,76 160,86 172,81" fill="white"/>
        
        
          <rect x="192" y="68" width="8" height="2" rx="1" fill="#374151" opacity="0.6"/>
          <rect x="192" y="72" width="8" height="2" rx="1" fill="#374151" opacity="0.6"/>
          <rect x="192" y="76" width="8" height="2" rx="1" fill="#374151" opacity="0.6"/>
        </svg>
      
        <svg className="absolute right-[0px] top-0" width="90" height="110" viewBox="0 0 90 110" fill="none">
          <circle cx="45" cy="20" r="16" fill="#fde68a" opacity="0.9"/>
          <rect x="28" y="36" width="34" height="44" rx="7" fill="#fb7185" opacity="0.8"/>
          <rect x="13" y="38" width="16" height="8" rx="4" fill="#fb7185" opacity="0.55"/>
          <rect x="61" y="38" width="16" height="8" rx="4" fill="#fb7185" opacity="0.55"/>
          <rect x="30" y="80" width="11" height="24" rx="5" fill="#f43f5e" opacity="0.65"/>
          <rect x="49" y="80" width="11" height="24" rx="5" fill="#f43f5e" opacity="0.65"/>
          <circle cx="38" cy="18" r="2.5" fill="#1f2937" opacity="0.5"/>
          <circle cx="52" cy="18" r="2.5" fill="#1f2937" opacity="0.5"/>
          <path d="M37 26 Q45 31 53 26" stroke="#1f2937" strokeWidth="1.5" fill="none" strokeLinecap="round" opacity="0.4"/>
        </svg>
       
        <div className="absolute right-[235px] top-[18px] w-8 h-8 rounded-full bg-purple-400 opacity-75 flex items-center justify-center text-white text-[14px]">📍</div>
        
        <svg className="absolute right-[310px] top-[5px]" width="24" height="24" viewBox="0 0 24 24" fill="none">
          <path d="M3 18L8 13L18 3L21 6L11 16L6 21L3 18Z" fill="#6366f1" opacity="0.75"/>
        </svg>
       
        <svg className="absolute right-[280px] top-[65px]" width="28" height="22" viewBox="0 0 28 22" fill="none">
          <rect x="1" y="14" width="5" height="7" rx="1" fill="#3b82f6" opacity="0.5"/>
          <rect x="9" y="9" width="5" height="12" rx="1" fill="#3b82f6" opacity="0.5"/>
          <rect x="17" y="4" width="5" height="17" rx="1" fill="#3b82f6" opacity="0.5"/>
          <path d="M2 10 Q9 4 14 7 Q19 10 25 3" stroke="#f59e0b" strokeWidth="1.5" fill="none" strokeLinecap="round"/>
        </svg>
      </div>
    </div>
  );
}


function GooglePartnerCert({ imgSrc }) {
  if (imgSrc) {
    return (
      <div className="border border-gray-300 rounded shadow-md overflow-hidden w-full max-w-[370px]">
        <img src={imgSrc} alt="Google Partner Certificate" className="w-full h-auto object-contain" />
      </div>
    );
  }
  
  return (
    <div className="border border-[#b0d8e8] rounded bg-white shadow-md overflow-hidden w-full max-w-[370px]" style={{fontFamily:"serif"}}>
      
      <div className="flex items-center justify-center gap-3 py-2 border-b border-gray-200">
        <span className="text-[12px] text-gray-600 font-sans font-semibold tracking-wide">Google Partners</span>
      </div>
      
      <div className="flex justify-center py-3">
        <div className="border border-gray-200 rounded px-3 py-1 flex items-center gap-2">
          <span className="text-[10px] font-black bg-red-600 text-white px-1 py-0.5 rounded-sm">PREMIER</span>
          <div>
            <p className="text-[10px] font-bold leading-none">
              <span className="text-blue-500">G</span><span className="text-red-500">o</span><span className="text-yellow-500">o</span><span className="text-blue-500">g</span><span className="text-green-500">l</span><span className="text-red-500">e</span>
            </p>
            <p className="text-[14px] font-black text-gray-700 leading-tight">Partner</p>
          </div>
        </div>
      </div>
      
      <div className="text-center px-6 pb-2">
        <p className="text-[22px] font-light text-[#5bb8d4] tracking-wide">Digital Marketing King<sup className="text-[12px]">®</sup></p>
      </div>
     
      <div className="text-center px-6 pb-3">
        <p className="text-[8.5px] text-gray-400 leading-relaxed">
          is hereby recognised for successfully completing the <span className="text-blue-500 font-semibold">Specialist Challenge</span><br/>
          by passing all of the <span className="font-semibold text-gray-600">Google Ads Advertising exams:</span> Ads Fundamentals, Search<br/>
          Advertising, Display Advertising, Mobile Advertising, Video Advertising, and Shopping Advertising.
        </p>
      </div>
    
      <div className="flex items-center justify-center gap-3 pb-3">
        {[
          {bg:"#ea4335",label:"Fundamentals",icon:<><circle cx="11" cy="11" r="6" fill="none" stroke="white" strokeWidth="1.5"/><text x="11" y="15" textAnchor="middle" fontSize="8" fontWeight="900" fill="white">G</text></>},
          {bg:"#4285f4",label:"Search",icon:<><polygon points="11,6 14,11 8,11" fill="none" stroke="white" strokeWidth="1.2"/><path d="M8 13 L11 18 L14 13" fill="none" stroke="white" strokeWidth="1.2"/></>},
          {bg:"#0078d7",label:"Display",icon:<><rect x="6" y="8" width="10" height="8" rx="1" fill="none" stroke="white" strokeWidth="1.2"/><rect x="8" y="6" width="6" height="4" rx="1" fill="none" stroke="white" strokeWidth="1.2"/></>},
          {bg:"#555",label:"Mobile",icon:<><rect x="8" y="6" width="6" height="10" rx="1.5" fill="none" stroke="white" strokeWidth="1.2"/><circle cx="11" cy="14.5" r="0.7" fill="white"/></>},
          {bg:"#ff0000",label:"Video",icon:<><rect x="5" y="8" width="12" height="8" rx="1.5" fill="none" stroke="white" strokeWidth="1.2"/><polygon points="9,10 9,14 14,12" fill="white"/></>},
          {bg:"#34a853",label:"Shopping",icon:<><path d="M7 9 L8 7 L14 7 L15 9" stroke="white" strokeWidth="1.2" fill="none"/><rect x="7" y="9" width="8" height="6" rx="1" fill="none" stroke="white" strokeWidth="1.2"/></>},
        ].map((ic,i)=>(
          <div key={i} className="flex flex-col items-center gap-0.5">
            <div className="w-[32px] h-[32px] rounded-full flex items-center justify-center" style={{background:ic.bg}}>
              <svg viewBox="0 0 22 22" width="22" height="22">{ic.icon}</svg>
            </div>
            <span className="text-[7px] text-gray-400 font-sans">{ic.label}</span>
          </div>
        ))}
      </div>
      
      <div className="flex items-center justify-between px-6 pb-4">
        <div className="w-[46px] h-[46px] rounded-full border-[3px] border-yellow-400 bg-white flex items-center justify-center shadow">
          <span className="font-black text-[20px] text-blue-500">G</span>
        </div>
        <div className="w-[46px] h-[46px] rounded-full border-2 border-gray-300 bg-white flex items-center justify-center shadow">
          <span className="text-[9px] font-black text-gray-600 font-sans">iab</span>
        </div>
        <div className="text-right">
          <p className="text-[10px] italic text-gray-600" style={{fontFamily:"cursive"}}>Tormond Pamela Eeahan</p>
          <p className="text-[8px] text-gray-400 font-sans">CEO – IAB Europe</p>
          <p className="text-[8px] text-gray-400 font-sans">JANUARY, 2023</p>
        </div>
      </div>
      
      <div className="border-t border-gray-200 bg-gray-50 py-1.5 text-center">
        <span className="text-[10px] text-gray-500 font-sans tracking-widest font-medium">Specialist Challenge</span>
      </div>
    </div>
  );
}


const missionSlides = [
  {
    title: "Our Mission",
    text: "Digital Marketing King always opts for the latest tools and advanced techniques to deliver clients the best results. On the other hand, our professional digital marketers and web developers thoroughly analyse the requirements and prepare an outline to show clients any changes if required by their end. We are the Best Digital Marketing Agency In India who aim to succeed in our niche by making our clients excel in their businesses. By saving our client's maximum cost and time, we ensure complete transparency during the project and open discussion to serve value.",
  },
  {
    title: "Our Vision",
    text: "We envision becoming the global leader in digital marketing solutions, empowering businesses of all sizes to achieve exponential growth. Our vision is to bridge the gap between technology and marketing, creating seamless, data-driven strategies that deliver measurable results and long-lasting impact for every client we serve.",
  },
  {
    title: "Our Values",
    text: "Integrity, innovation, and excellence form the core of everything we do. We believe in transparent communication, continuous learning, and delivering beyond expectations. Our team is united by the shared belief that every client deserves dedicated attention, cutting-edge solutions, and consistent results that stand the test of time.",
  },
];

function MissionIllustration() {
  return (
    <svg viewBox="0 0 420 300" width="100%" style={{maxWidth:420}} fill="none" xmlns="http://www.w3.org/2000/svg">
      
      <ellipse cx="90" cy="240" rx="62" ry="52" fill="none" stroke="#e5e7eb" strokeWidth="2"/>
      <path d="M40 240 A50 50 0 0 1 140 240" fill="none" stroke="#fbbf24" strokeWidth="8" strokeLinecap="round"/>
      <path d="M40 240 A50 50 0 0 1 80 198" fill="none" stroke="#374151" strokeWidth="8" strokeLinecap="round"/>
      <line x1="90" y1="240" x2="72" y2="208" stroke="#1f2937" strokeWidth="3" strokeLinecap="round"/>
      <circle cx="90" cy="240" r="8" fill="#374151"/>
      <circle cx="90" cy="240" r="4" fill="white"/>
     
      <rect x="130" y="100" width="160" height="130" rx="5" fill="#374151" opacity="0.9"/>
      <rect x="130" y="100" width="160" height="18" rx="5" fill="#4b5563"/>
      <circle cx="142" cy="109" r="3" fill="#9ca3af"/>
      <circle cx="153" cy="109" r="3" fill="#9ca3af"/>
      <circle cx="164" cy="109" r="3" fill="#9ca3af"/>
      <rect x="140" y="128" width="140" height="50" rx="3" fill="#fbbf24" opacity="0.9"/>
      <rect x="140" y="185" width="60" height="8" rx="2" fill="#9ca3af" opacity="0.6"/>
      <rect x="140" y="196" width="90" height="8" rx="2" fill="#9ca3af" opacity="0.4"/>
      <rect x="140" y="207" width="75" height="8" rx="2" fill="#9ca3af" opacity="0.4"/>

      <rect x="255" y="130" width="90" height="115" rx="4" fill="white" stroke="#e5e7eb" strokeWidth="1.5"/>
      <text x="300" y="188" textAnchor="middle" fontSize="42" fontWeight="900" fill="#374151" opacity="0.8">A</text>
      <rect x="264" y="138" width="72" height="6" rx="2" fill="#e5e7eb"/>
      <rect x="264" y="147" width="55" height="4" rx="2" fill="#e5e7eb"/>
     
      <circle cx="335" cy="195" r="26" fill="none" stroke="#374151" strokeWidth="3"/>
      <circle cx="335" cy="195" r="18" fill="none" stroke="#374151" strokeWidth="2"/>
      <line x1="353" y1="213" x2="368" y2="228" stroke="#374151" strokeWidth="4" strokeLinecap="round"/>
     
      <circle cx="165" cy="240" r="38" fill="none" stroke="#e5e7eb" strokeWidth="2"/>
      <path d="M165 240 L203 240 A38 38 0 0 0 165 202 Z" fill="#fbbf24" opacity="0.8"/>
      <path d="M165 240 L165 202 A38 38 0 0 0 127 240 Z" fill="#374151" opacity="0.7"/>
      <path d="M165 240 L127 240 A38 38 0 0 0 165 278 Z" fill="#9ca3af" opacity="0.5"/>
    
      <rect x="355" y="200" width="8" height="60" rx="3" fill="#3b82f6" opacity="0.85" transform="rotate(-15 355 200)"/>
      <polygon points="355,255 363,255 359,268" fill="#fbbf24" transform="rotate(-15 355 200)"/>
      
      <line x1="30" y1="285" x2="400" y2="285" stroke="#e5e7eb" strokeWidth="2"/>
    </svg>
  );
}

function MissionSection() {
  const [active, setActive] = useState(0);
  useEffect(() => {
    const t = setInterval(() => setActive(p => (p + 1) % missionSlides.length), 5000);
    return () => clearInterval(t);
  }, []);

  return (
    <section className="bg-white py-16 px-6">
      <div className="max-w-[1100px] mx-auto flex flex-col lg:flex-row items-center gap-10">
       
        <div className="flex-1 flex justify-center items-center">
          <MissionIllustration />
        </div>
       
        <div className="flex-1 max-w-[500px]">
          <h2 className="text-[28px] font-black text-gray-900 text-center mb-2">
            {missionSlides[active].title}
          </h2>
         
          <div className="flex items-center justify-center gap-1.5 mb-6">
            <span className="block w-5 h-[3px] bg-[#e4a830] rounded-full"/>
            <span className="block w-3 h-[3px] bg-[#e4a830] rounded-full"/>
          </div>
          <p className="text-[14.5px] text-gray-700 leading-[1.85]">
            {missionSlides[active].text}
          </p>
        </div>
      </div>
     
      <div className="flex justify-center gap-2 mt-10">
        {missionSlides.map((_, i) => (
          <button
            key={i}
            onClick={() => setActive(i)}
            className="rounded-full transition-all duration-300"
            style={{
              width: i === active ? 22 : 9,
              height: 9,
              background: i === active ? "#374151" : "#d1d5db",
            }}
          />
        ))}
      </div>
    </section>
  );
}

const timelineSteps = [
  {
    label: "Analysis",
    text: "The best way to make sure you get your point across is to do some research in advance. You can also plan out what you want to cover and make sure your project flows well.",
    active: false,
  },
  {
    label: "Design",
    text: "Analysis is the process of gathering and comparing information about the web and its operation and use in order to improve the web's overall quality and to identify problem areas.",
    active: true,
  },
  {
    label: "Development",
    text: "Based on the data and result, we come up with a design mockup of your website and keep on working on it until you get that right.",
    active: true,
  },
  {
    label: "Testing",
    text: "After the design mocks up has been approved our developers start building the site.",
    active: true,
  },
  {
    label: "Live",
    text: "We continuously offer our support to ensure that the Project is Delivered.",
    active: true,
  },
];

function TimelineSection() {
  return (
    <section className="bg-white py-16 px-6">
      <div className="max-w-[800px] mx-auto">
        {timelineSteps.map((step, i) => (
          <div key={i} className="relative flex items-start mb-0" style={{minHeight: 130}}>
           
            <div className="w-[calc(50%-40px)] flex justify-end pr-2 pt-4">
              <div
                className="border border-gray-200 rounded p-4 max-w-[300px] text-center"
                style={{background:"#fff", boxShadow:"0 1px 4px rgba(0,0,0,0.05)"}}
              >
                <p className="text-[13px] text-gray-600 leading-relaxed">{step.text}</p>
              </div>
           
              <div className="flex items-center justify-end mt-7 ml-2">
                <svg width="28" height="12" viewBox="0 0 28 12" fill="none">
                  <line x1="0" y1="6" x2="20" y2="6" stroke="#d1d5db" strokeWidth="1.5"/>
                  <polygon points="18,2 28,6 18,10" fill="#d1d5db"/>
                </svg>
              </div>
            </div>

          
            <div className="relative flex flex-col items-center" style={{width:80}}>
             
              {i > 0 && (
                <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[2px] bg-gray-300" style={{height:"50%", top:0, borderStyle:"dashed", borderLeft:"2px dashed #d1d5db", background:"none"}}/>
              )}
             
              <div
                className="relative z-10 rounded-full border-2 flex items-center justify-center mt-6"
                style={{
                  width: step.active ? 22 : 16,
                  height: step.active ? 22 : 16,
                  borderColor: step.active ? "#f59e0b" : "#d1d5db",
                  background: step.active ? "white" : "#f3f4f6",
                  marginTop: 24,
                }}
              >
                {step.active && <div className="w-2.5 h-2.5 rounded-full bg-[#f59e0b]"/>}
              </div>
             
              {i < timelineSteps.length - 1 && (
                <div style={{flex:1, borderLeft:"2px dashed #d1d5db", height:"100%", marginTop:4}}/>
              )}
            </div>

          
            <div className="w-[calc(50%-40px)] flex items-start pl-3 pt-[30px]">
              <span
                className="text-[18px] font-bold"
                style={{color: step.active ? "#f59e0b" : "#9ca3af"}}
              >
                {step.label}
              </span>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}


const reviews = [
  {
    text: "A heartfelt thanks to Digital Marketing King for bringing immense traffic, high ranking, boosted visibility and greater sales to my business. Indeed, their Search Engine Optimization services are a boon for multiple leading IT firms and businesses. They strive to provide promising results within the committed duration. Keep it up and kudos to their team!",
    name: "Kamal",
    role: "CEO kamal Fine Art Institute",
    avatar: "K",
  },
  {
    text: "Working with Digital Marketing King has been a game changer for our business. Their expertise in digital marketing is unparalleled. They helped us achieve top rankings within months and our organic traffic increased significantly. Highly recommended!",
    name: "Rahul Sharma",
    role: "Founder, SP Enterprise",
    avatar: "R",
  },
  {
    text: "Exceptional service and results. The team at Digital Marketing King truly understands what it takes to compete in today's digital landscape. Professional, punctual, and highly skilled. They delivered beyond our expectations.",
    name: "Priya Singh",
    role: "Director, Global Traders Co.",
    avatar: "P",
  },
];

const bgIcons = [
  { x: "5%", y: "15%", size: 36, path: "M4 4h16v16H4z M8 8h8v8H8z", opacity: 0.08 },
  { x: "15%", y: "60%", size: 28, path: "M12 2L2 22h20L12 2z", opacity: 0.06 },
  { x: "70%", y: "10%", size: 40, path: "M2 12h20M12 2v20", opacity: 0.07 },
  { x: "85%", y: "65%", size: 32, path: "M4 8 Q12 2 20 8 Q12 14 4 8z", opacity: 0.07 },
  { x: "40%", y: "75%", size: 30, path: "M12 2a10 10 0 1 1 0 20 10 10 0 0 1 0-20z", opacity: 0.06 },
];

function ReviewsSection() {
  const [active, setActive] = useState(0);
  const [reviewForm, setReviewForm] = useState({
    name: "",
    email: "",
    service: "",
    message: "",
  });
  const [reviewSubmitting, setReviewSubmitting] = useState(false);
  const [reviewMsg, setReviewMsg] = useState(null);

  const handleReviewChange = (e) =>
    setReviewForm((f) => ({ ...f, [e.target.name]: e.target.value }));

  const handleReviewSubmit = async () => {
    if (
      !reviewForm.name ||
      !reviewForm.email ||
      !reviewForm.service ||
      !reviewForm.message
    ) {
      setReviewMsg({ type: "error", text: "Please fill in all required fields." });
      return;
    }
    setReviewSubmitting(true);
    setReviewMsg(null);
    try {
      const res = await fetch("http://localhost:5000/api/review", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(reviewForm),
      });
      let data;
      let errorText = '';
      try {
        data = await res.json();
      } catch (jsonErr) {
        data = null;
        errorText = 'Server returned invalid response.';
      }
      if (res.ok && data && data.success) {
        setReviewMsg({ type: "success", text: "Review submitted! Thank you." });
        setReviewForm({ name: "", email: "", service: "", message: "" });
      } else {
        setReviewMsg({
          type: "error",
          text: (data && data.error) || errorText || `Error: ${res.status} ${res.statusText}`,
        });
      }
    } catch (err) {
      setReviewMsg({ type: "error", text: err?.message || "Network error. Please try again." });
    } finally {
      setReviewSubmitting(false);
    }
  };

  return (
    <section
      className="relative py-14 px-6 overflow-hidden"
      style={{background:"#f5a623"}}
    >
     
      {bgIcons.map((ic, i) => (
        <div key={i} className="absolute pointer-events-none" style={{left:ic.x, top:ic.y}}>
          <svg width={ic.size} height={ic.size} viewBox="0 0 24 24" fill="none">
            <path d={ic.path} stroke="white" strokeWidth="1.5" opacity={ic.opacity * 8}/>
          </svg>
        </div>
      ))}
   
      {["8%","20%","75%","90%"].map((l,i)=>(
        <div key={i} className="absolute pointer-events-none" style={{left:l, top: i%2===0?"8%":"70%", opacity:0.09}}>
          <svg width="40" height="50" viewBox="0 0 40 50" fill="none">
            <circle cx="20" cy="18" r="14" stroke="white" strokeWidth="2"/>
            <rect x="13" y="32" width="14" height="4" rx="2" fill="white"/>
            <rect x="14" y="37" width="12" height="4" rx="2" fill="white"/>
            <rect x="16" y="42" width="8" height="4" rx="2" fill="white"/>
          </svg>
        </div>
      ))}

      <div className="max-w-[1100px] mx-auto flex flex-col lg:flex-row gap-8 items-start relative z-10">

       
        <div className="flex-1">
          <h2 className="text-[32px] font-black text-white mb-2">Review From Clients</h2>
          <div className="flex items-center gap-1.5 mb-8">
            <span className="block w-6 h-[3px] bg-white rounded-full opacity-70"/>
            <span className="block w-3 h-[3px] bg-white rounded-full opacity-50"/>
          </div>

       
          <div
            className="rounded-lg p-7 max-w-[480px] relative"
            style={{background:"#2d2d2d"}}
          >
        
            <div className="absolute top-0 right-0 w-0 h-0"
              style={{borderLeft:"50px solid transparent", borderTop:"50px solid #ef4444", opacity:0.5}}/>

            <p className="text-[14px] text-gray-200 italic leading-[1.85] mb-5">
              "{reviews[active].text}"
            </p>
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-3">
                <div
                  className="w-[46px] h-[46px] rounded-lg flex items-center justify-center text-white font-black text-[18px]"
                  style={{background:"#f59e0b"}}
                >
                  {reviews[active].avatar}
                </div>
                <div>
                  <p className="text-white font-bold text-[15px]">{reviews[active].name}</p>
                  <p className="text-gray-400 text-[12px]">{reviews[active].role}</p>
                </div>
              </div>
          
              <svg width="36" height="28" viewBox="0 0 36 28" fill="none" className="opacity-30">
                <path d="M0 28V16C0 7.2 5.6 1.6 16.8 0L18 3.2C12.4 4.4 9.6 7.6 9.6 12H16V28H0zM20 28V16C20 7.2 25.6 1.6 36.8 0L38 3.2C32.4 4.4 29.6 7.6 29.6 12H36V28H20z" fill="white"/>
              </svg>
            </div>
          </div>

        
          <div className="flex items-center gap-2 mt-5 ml-2">
            {reviews.map((_,i)=>(
              <button key={i} onClick={()=>setActive(i)}
                className="rounded-full transition-all"
                style={{width: i===active?22:9, height:9, background: i===active?"#1f2937":"rgba(255,255,255,0.5)"}}
              />
            ))}
            <span className="w-2 h-2 rounded-full bg-white/30"/>
            <span className="w-2 h-2 rounded-full bg-white/30"/>
            <span className="w-2 h-2 rounded-full bg-white/30"/>
            <span className="w-2 h-2 rounded-full bg-white/30"/>
          </div>
        </div>

      
        <div
          className="w-full lg:w-[420px] rounded-lg p-6 flex-shrink-0"
          style={{background:"#f0c060"}}
        >
          <h3 className="text-[22px] font-black text-gray-900 text-center leading-tight mb-2">
            Write a Review
          </h3>
          <div className="flex items-center justify-center gap-1.5 mb-5">
            <span className="block w-5 h-[3px] bg-teal-500 rounded-full"/>
            <span className="block w-3 h-[3px] bg-teal-400 rounded-full"/>
          </div>

          <div className="space-y-3">
            <div className="flex gap-3">
              <input
                type="text"
                name="name"
                placeholder="Name *"
                value={reviewForm.name}
                onChange={handleReviewChange}
                className="flex-1 bg-white/80 rounded px-3 py-2.5 text-[13px] placeholder-gray-400 outline-none border border-transparent focus:border-yellow-600 focus:bg-white transition-all"
              />
              <input
                type="email"
                name="email"
                placeholder="Email *"
                value={reviewForm.email}
                onChange={handleReviewChange}
                className="flex-1 bg-white/80 rounded px-3 py-2.5 text-[13px] placeholder-gray-400 outline-none border border-transparent focus:border-yellow-600 focus:bg-white transition-all"
              />
            </div>
            <select
              name="service"
              value={reviewForm.service}
              onChange={handleReviewChange}
              className="w-full bg-white/80 rounded px-3 py-2.5 text-[13px] text-gray-500 outline-none border border-transparent focus:border-yellow-600 focus:bg-white transition-all appearance-none cursor-pointer"
            >
              <option value="">Select Service *</option>
              <option>SEO</option>
              <option>Social Media Marketing</option>
              <option>PPC Advertising</option>
              <option>Web Development</option>
              <option>Content Marketing</option>
            </select>
            <textarea
              name="message"
              placeholder="Your review *"
              value={reviewForm.message}
              onChange={handleReviewChange}
              rows={5}
              className="w-full bg-white/80 rounded px-3 py-2.5 text-[13px] placeholder-gray-400 outline-none border border-transparent focus:border-yellow-600 focus:bg-white transition-all resize-y"
            />
            
            {reviewMsg && (
              <div className={`text-[13px] font-bold p-3 rounded ${reviewMsg.type === 'error' ? 'bg-red-100 text-red-700' : 'bg-green-100 text-green-700'}`}>
                {reviewMsg.text}
              </div>
            )}
            
            <button
              onClick={handleReviewSubmit}
              disabled={reviewSubmitting}
              className="w-full bg-[#f5a623] hover:bg-yellow-500 text-gray-900 font-black py-2.5 rounded text-[13px] tracking-wide transition-all disabled:opacity-60 disabled:cursor-not-allowed"
            >
              {reviewSubmitting ? "Submitting..." : "SUBMIT REVIEW"}
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}



export default function AboutUs() {
  const certImg = null;

  return (
    <div className="font-sans bg-white min-h-screen" style={{fontFamily:"'Nunito','Segoe UI',sans-serif"}}>
      <style>{`@import url('https://fonts.googleapis.com/css2?family=Nunito:wght@400;600;700;800;900&display=swap'); *{box-sizing:border-box;}`}</style>

    
      <AboutHeroBanner />

    
      <div className="max-w-[1100px] mx-auto px-6 md:px-10 py-14">
      
        <h2 className="text-[30px] md:text-[36px] font-black text-gray-900 text-center leading-tight mb-3">
          Digital Marketing King -<br/>
          Your True Google Promotion<br/>
          Partner!
        </h2>
        <div className="flex justify-center mb-10">
          <div className="w-[65px] h-[3.5px] bg-[#e4a830] rounded-full"/>
        </div>

    
        <div className="flex flex-col lg:flex-row gap-10 items-start">
          <div className="flex-1 text-[14.5px] text-gray-700 leading-[1.9] space-y-5">
            <p>
              Digital Marketing King was built to cater to all client requirements with 100% accuracy, efficiency
              and productivity. We provide a wider spectrum of Information Technology business solutions that meets
              every business entrepreneur's custom requirements. We aim to enrich your organisation with intensive
              growth and impeccable, lasting results. We always adopt a strategic process to process our business
              operations. With 100% transparency in the deal, contracting with us would be your choice, but our
              commitment is to you.
            </p>
            <p>
              Our 360-degree IT business solutions include everything that you, being the most concerned and
              responsible person of your business, could reckon of. We serve value to you in the form of potent
              web development, app development, UI/UX designing, graphic designing, digital marketing, Google map
              listing, and many more worthwhile IT business services. That's why we are renowned as the Best
              Digital Marketing Agency In India.
            </p>
          </div>
          <div className="lg:w-[390px] flex-shrink-0">
            <GooglePartnerCert imgSrc={certImg} />
          </div>
        </div>

      
        <div className="mt-8 text-[14.5px] text-gray-700 leading-[1.9] space-y-5">
          <p>
            Not only this, but as we all know that today's advancements have reached the pinnacle, and so has our
            adept team. We're fully updated with the latest technologies and trending approaches to aid leading and
            new companies in meeting their business goals strategically. To serve you flawlessly, we employ smart
            applications and devices that render organic results in little to no time with high accuracy and
            efficiency. We also assist you with the planning strategy so as to eliminate the cut-throat market
            competition and stand outside the crowd.
          </p>
          <p>
            Employing the ideal working strategies, our dedicated and hard-working team is ambitious and leads one
            another to produce truly impressive outcomes. We are so sure that working with us would be your best
            business decision and we promise you never to disappoint in any way. With hands-on experience in the
            respective niche and skills at peak, we've served many customers worldwide. We're ecstatic to complete
            more than 100 successful projects, and the number is still counting. Our support team is cooperative
            and conscious of every query or doubt you may have before, during or after the project completion. They
            are readily available to provide outstanding results and complete customer satisfaction by promptly
            listening, responding and resolving all your issues.
          </p>
        </div>
      </div>

      
      <MissionSection />

     
      <TimelineSection />

      <ReviewsSection />

    
      
    </div>
  );
}