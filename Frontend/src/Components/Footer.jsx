// React Icons
import {
  FaFacebookF,
  FaTwitter,
  FaLinkedinIn,
  FaInstagram,
  FaPinterestP,
  FaArrowRight,
  FaPhoneAlt,
  FaEnvelope,
  FaMapMarkerAlt
} from 'react-icons/fa';

// Assets
import bgImg from '../assets/13th.webp';
import logo from '../assets/logo.webp';
import i1 from '../assets/google.png';
import i2 from '../assets/g10.webp';
import i3 from '../assets/g2.webp';
import i4 from '../assets/g3.webp';
import i5 from '../assets/g4.webp';
import i6 from '../assets/g5.webp';
import i7 from '../assets/g6.webp';

/**
 * Footer Component
 * Displays company information, service links, useful links, and social media
 */
export default function FooterSection() {
  // Service categories
  const services1 = [
    'Static Website Designing',
    'Dynamic Website Designing',
    'Ecommerce Website Designing',
    'Custom Website Designing',
    'Wordpress Website Designing',
    'Landing Page Designing',
    'MLM Website Designing'
  ];

  const services2 = [
    'PHP Website Development',
    'Ecommerce Website Development',
    'Custom Website Development',
    'MLM Software Development',
    'Multi Vendor Ecommerce Website'
  ];

  const services3 = [
    'Mobile App Development',
    'Android App development',
    'IOS App Development',
    'Native App development',
    'Hybrid App development'
  ];

  const services4 = [
    'Search Engine Optimization',
    'Google Business Listing SEO',
    'Local SEO',
    'Google Ads',
    'Performance Marketing',
    'Facebook Marketing',
    'Instagram Marketing',
    'Google Promotion'
  ];

  // Footer navigation links
  const usefulLinks = [
    'Terms and Conditions',
    'Privacy Policy',
    'Policy',
    'Feedback',
    'Career',
    'Sitemap',
    'Pay Online'
  ];

  const quickLinks = [
    'Home',
    'About us',
    'Portfolio',
    'Blog',
    'FAQ',
    'Payment Option',
    'Contact us'
  ];

  const lineAnimation = `
  .line-wrap{
    display:flex;
    align-items:center;
    gap:8px;
    margin-top:18px;
    margin-bottom:22px;
  }

  .line{
    position:relative;
    overflow:hidden;
    background:#2a2a2a;
    height:3px;
  }

  .line.big{
    width:58px;
  }

  .line.small{
    width:18px;
  }

  .moving-line{
    position:absolute;
    top:0;
    left:-100%;
    width:100%;
    height:100%;
    background:#e8b84d;
    animation:lineMove 1.6s linear infinite;
  }

  .line:nth-child(2) .moving-line{
    animation-delay:.15s;
  }

  .line:nth-child(3) .moving-line{
    animation-delay:.3s;
  }

  @keyframes lineMove{
    0%{
      left:-100%;
    }

    100%{
      left:100%;
    }
  }
`;

  return (
    <>
      <style>{lineAnimation}</style>

      <footer className="bg-[#151414] text-white pt-14 overflow-hidden font-sans">
        <div className="max-w-7xl mx-auto px-6">

          
          <div className="grid grid-cols-4 gap-16">

           
            <div>
              <h3 className="font-bold text-[18px]">
                Website Designing
              </h3>

              <div className="line-wrap">
                <div className="line big">
                  <div className="moving-line"></div>
                </div>

                <div className="line small">
                  <div className="moving-line"></div>
                </div>

                <div className="line small">
                  <div className="moving-line"></div>
                </div>
              </div>

              <div className="space-y-4 text-[15px]">
                {services1.map((item, index) => (
                  <div
                    key={index}
                    className="flex items-center gap-3"
                  >
                    <FaArrowRight className="text-[11px]" />

                    <span className="cursor-pointer transition-all duration-300 hover:text-[#e8b84d]">
                      {item}
                    </span>
                  </div>
                ))}
              </div>
            </div>

            <div>
              <h3 className="font-bold text-[18px]">
                Website Development
              </h3>

              <div className="line-wrap">
                <div className="line big">
                  <div className="moving-line"></div>
                </div>

                <div className="line small">
                  <div className="moving-line"></div>
                </div>

                <div className="line small">
                  <div className="moving-line"></div>
                </div>
              </div>

              <div className="space-y-4 text-[15px]">
                {services2.map((item, index) => (
                  <div
                    key={index}
                    className="flex items-center gap-3"
                  >
                    <FaArrowRight className="text-[11px]" />

                    <span className="cursor-pointer transition-all duration-300 hover:text-[#e8b84d]">
                      {item}
                    </span>
                  </div>
                ))}
              </div>
            </div>

           
            <div>
              <h3 className="font-bold text-[18px]">
                Mobile App Development
              </h3>

              <div className="line-wrap">
                <div className="line big">
                  <div className="moving-line"></div>
                </div>

                <div className="line small">
                  <div className="moving-line"></div>
                </div>

                <div className="line small">
                  <div className="moving-line"></div>
                </div>
              </div>

              <div className="space-y-4 text-[15px]">
                {services3.map((item, index) => (
                  <div
                    key={index}
                    className="flex items-center gap-3"
                  >
                    <FaArrowRight className="text-[11px]" />

                    <span className="cursor-pointer transition-all duration-300 hover:text-[#e8b84d]">
                      {item}
                    </span>
                  </div>
                ))}
              </div>
            </div>

          
            <div>
              <h3 className="font-bold text-[18px]">
                Digital Marketing
              </h3>

              <div className="line-wrap">
                <div className="line big">
                  <div className="moving-line"></div>
                </div>

                <div className="line small">
                  <div className="moving-line"></div>
                </div>

                <div className="line small">
                  <div className="moving-line"></div>
                </div>
              </div>

              <div className="space-y-4 text-[15px]">
                {services4.map((item, index) => (
                  <div
                    key={index}
                    className="flex items-center gap-3"
                  >
                    <FaArrowRight className="text-[11px]" />

                    <span className="cursor-pointer transition-all duration-300 hover:text-[#e8b84d]">
                      {item}
                    </span>
                  </div>
                ))}
              </div>
            </div>
          </div>

         
          <div className="grid grid-cols-[330px_210px_210px_1fr] gap-14 mt-0 items-start">

           
            <div className="bg-[#f4f4f4] text-black border border-[#e0b04b] shadow-[0_0_35px_rgba(244,194,71,0.95),0_0_70px_rgba(244,194,71,0.45)] px-8 pt-7 pb-7">

              <img
                src={logo}
                alt=""
                className="w-50"
              />

              <p className="mt-1 text-[14px] font-medium">
                Design, Innovation and Growth
              </p>

              <div className="mt-5 space-y-3 text-[14px] font-semibold">

                <div className="flex items-center gap-2">
                  <FaPhoneAlt className="text-[14px]" />
                  <span>+91-9910075663</span>
                </div>

                <div className="flex items-center gap-2">
                  <FaPhoneAlt className="text-[14px]" />
                  <span>+91-8130253578</span>
                </div>

                <div className="flex items-center gap-2">
                  <FaEnvelope className="text-[14px]" />
                  <span>info@digitalmarketingking.in</span>
                </div>

                <div className="flex items-start gap-2 leading-[1.45]">
                  <FaMapMarkerAlt className="text-[14px] mt-1" />

                  <span>
                    A-3A, 1st floor, Milap Nagar,
                    Uttam Nagar, New Delhi -110059
                  </span>
                </div>
              </div>

              <h3 className="mt-9 text-[#e0b04b] text-[18px] font-bold">
                Follow us
              </h3>

              <div className="line-wrap">
                <div className="line big">
                  <div className="moving-line"></div>
                </div>

                <div className="line small">
                  <div className="moving-line"></div>
                </div>

                <div className="line small">
                  <div className="moving-line"></div>
                </div>
              </div>

              <div className="flex gap-3 mt-7">

                <div className="w-11 h-11 rounded-full bg-[#3b5998] flex items-center justify-center text-white text-[16px]">
                  <FaFacebookF />
                </div>

                <div className="w-11 h-11 rounded-full bg-[#55acee] flex items-center justify-center text-white text-[16px]">
                  <FaTwitter />
                </div>

                <div className="w-11 h-11 rounded-full bg-[#0077b5] flex items-center justify-center text-white text-[16px]">
                  <FaLinkedinIn />
                </div>

                <div className="w-11 h-11 rounded-full bg-[#e4405f] flex items-center justify-center text-white text-[16px]">
                  <FaInstagram />
                </div>

                <div className="w-11 h-11 rounded-full bg-black flex items-center justify-center text-white text-[16px]">
                  <FaPinterestP />
                </div>
              </div>
            </div>

            {/* QUICK LINKS */}
            <div className="pt-29.5">

              <h3 className="font-bold text-[20px]">
                Quick Links
              </h3>

              <div className="line-wrap">
                <div className="line big">
                  <div className="moving-line"></div>
                </div>

                <div className="line small">
                  <div className="moving-line"></div>
                </div>

                <div className="line small">
                  <div className="moving-line"></div>
                </div>
              </div>

              <div className="space-y-2 text-[16px]">
                {quickLinks.map((item, index) => (
                  <div
                    key={index}
                    className="flex items-center gap-3"
                  >
                    <FaArrowRight className="text-[12px]" />

                    <span className="cursor-pointer transition-all duration-300 hover:text-[#e8b84d]">
                      {item}
                    </span>
                  </div>
                ))}
              </div>
            </div>

          
            <div className="pt-28.75">

              <h3 className="font-bold text-[20px]">
                Useful Links
              </h3>

              <div className="line-wrap">
                <div className="line big">
                  <div className="moving-line"></div>
                </div>

                <div className="line small">
                  <div className="moving-line"></div>
                </div>

                <div className="line small">
                  <div className="moving-line"></div>
                </div>
              </div>

              <div className="space-y-2 text-[16px]">
                {usefulLinks.map((item, index) => (
                  <div
                    key={index}
                    className="flex items-center gap-3"
                  >
                    <FaArrowRight className="text-[12px]" />

                    <span className="cursor-pointer transition-all duration-300 hover:text-[#e8b84d]">
                      {item}
                    </span>
                  </div>
                ))}
              </div>
            </div>

          
            <div className="flex flex-col items-center pt-25">

              <img
                src={bgImg}
                alt=""
                className="w-50"
              />

              <button className="mt-2 bg-[#f4c247] hover:bg-yellow-400 text-white font-bold text-[12px] px-12 py-5 rounded-full flex items-center gap-1 transition-all duration-300">
                LET'S DISCUSS YOUR PROJECT
                <FaArrowRight />
              </button>
            </div>
          </div>
        </div>

      
        <div className="bg-white py-10 -mt-7.5">

          <div className="max-w-7xl mx-auto flex items-center justify-center gap-14 flex-wrap">

            <img src={i1} alt="" className="h-16" />
            <img src={i2} alt="" className="h-16" />
            <img src={i3} alt="" className="h-12" />
            <img src={i4} alt="" className="h-12" />
            <img src={i5} alt="" className="h-14" />
            <img src={i6} alt="" className="h-14" />
            <img src={i7} alt="" className="h-14" />
          </div>

          <div className="text-center mt-8 text-black font-semibold text-[18px]">
            Copyright © 2011-2025. All Rights Reserved.
            <span className="text-[#c89b3c]">
              {" "}Digital Marketing King®
            </span>
          </div>
        </div>
      </footer>
    </>
  );
}