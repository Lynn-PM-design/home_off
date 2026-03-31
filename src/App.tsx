import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { AlertCircle, ExternalLink, Search, ChevronRight } from 'lucide-react';

const translations = {
  zh: {
    nav: [
      { name: 'OA系统', hasDropdown: false },
      { name: '人事通', hasDropdown: false },
      { name: '行政百宝箱', hasDropdown: false },
      { name: 'iHub', hasDropdown: false },
      { name: 'Conf', hasDropdown: false },
      { name: '程里社区', hasDropdown: false },
      { name: '公共', hasDropdown: true },
      { name: '技术', hasDropdown: true },
    ],
    searchPlaceholder: '产品/政策/事件',
    searchBtn: '全搜搜索',
    site: '官网',
    langToggle: 'EN',
    banner: (
      <>
        亲爱的程里伙伴：为进一步提升使用体验，方便大家更高效地获取内部应用及重要资讯，飞书已上线新版 Home 页。
        <span className="text-red-600 font-bold mx-1">截止到2026年Q2，旧版Home页将正式停止服务。</span>
        特别提醒您，旧版Home页的【全程搜索】功能所返回的结果可能存在不准确，为避免信息遗漏或获取错误内容，建议您使用飞书内的搜索功能进行查找。
        请大家通过以下链接进入飞书工作台，并及时收藏，以便后续便捷访问：
        <a href="https://applink.larkenterprise.com/client/workplace/open" target="_blank" rel="noopener noreferrer" className="text-[#1e88e5] hover:underline mx-1">https://applink.larkenterprise.com/client/workplace/open</a>。
        如在使用过程中有任何疑问或需要协助，欢迎通过邮件联系：
        <a href="mailto:culture@trip.com" className="text-[#1e88e5] hover:underline mx-1">culture@trip.com</a>。
        感谢您的理解与支持！
      </>
    ),
    modalTitle: '系统下线及迁移通知',
    modalGreeting: '亲爱的程里伙伴：',
    modalP1: '为进一步提升使用体验，方便大家更高效地获取内部应用及重要资讯，飞书已上线新版 Home 页。',
    modalHighlight: '截止到 2026 年 Q2，旧版 Home 页将正式停止服务。',
    modalWarning: '特别提醒您，旧版Home页的【全程搜索】功能所返回的结果可能存在不准确，为避免信息遗漏或获取错误内容，建议您使用飞书内的搜索功能进行查找。',
    modalP2: '请大家通过以下链接进入飞书工作台，并及时收藏，以便后续便捷访问：',
    modalP3: (
      <>
        如在使用过程中有任何疑问或需要协助，欢迎通过邮件联系：
        <a href="mailto:culture@trip.com" className="text-[#1e88e5] hover:underline">culture@trip.com</a>。
        <br />
        感谢您的理解与支持！
      </>
    ),
    modalBtn: '我知道了',
    loginTitle: 'Service系统登录',
    loginUser: '用 户 名',
    loginPass: '密 码',
    loginDomain: '域',
    loginBtn: '登 录',
    offlinePage: 'Offline页面（免登录）',
    cantLogin: '无法登录',
    emergency: '紧急入口',
    newsTitle: '公司新闻',
    newsMore: 'More',
    helpdeskTitle: 'IT Helpdesk 通道',
    helpdeskDesc: '各类权限申请/Windows账号/电脑软硬件/电话问题'
  },
  en: {
    nav: [
      { name: 'OA', hasDropdown: false },
      { name: 'HR Plus', hasDropdown: false },
      { name: 'Admin Service', hasDropdown: false },
      { name: 'iHub', hasDropdown: false },
      { name: 'TripConnect', hasDropdown: false },
      { name: 'Common', hasDropdown: true },
      { name: 'Tech', hasDropdown: true },
    ],
    searchPlaceholder: 'Search',
    searchBtn: 'Trip Search',
    site: 'Trip',
    langToggle: 'CN',
    banner: (
      <>
        Dear colleagues, to further enhance the user experience and provide more convenient access to internal applications and important information, the new Home page has been launched on Lark. The current Home page will be 
        <span className="text-red-600 font-bold mx-1">officially retired in Q2 2026.</span> 
        Please be advised that the search results returned by the [Trip Search] feature on the old Home page may be inaccurate. To avoid missing information or retrieving incorrect content, we recommend using the search function within Lark instead. 
        Please access the Lark Workplace via the following link and bookmark it for future use: 
        <a href="https://applink.larkenterprise.com/client/workplace/open" target="_blank" rel="noopener noreferrer" className="text-[#1e88e5] hover:underline mx-1">https://applink.larkenterprise.com/client/workplace/open</a>. 
        If you have any questions or require assistance during this transition, please feel free to contact us at 
        <a href="mailto:culture@trip.com" className="text-[#1e88e5] hover:underline mx-1">culture@trip.com</a>. 
        Thank you for your understanding and support!
      </>
    ),
    modalTitle: 'System Offline & Migration Notice',
    modalGreeting: 'Dear colleagues,',
    modalP1: 'To further enhance the user experience and provide more convenient access to internal applications and important information, the new Home page has been launched on Lark.',
    modalHighlight: 'The current Home page will be officially retired in Q2 2026.',
    modalWarning: 'Please be advised that the search results returned by the [Trip Search] feature on the old Home page may be inaccurate. To avoid missing information or retrieving incorrect content, we recommend using the search function within Lark instead.',
    modalP2: 'Please access the Lark Workplace via the following link and bookmark it for future use:',
    modalP3: (
      <>
        If you have any questions or require assistance during this transition, please feel free to contact us at 
        <a href="mailto:culture@trip.com" className="text-[#1e88e5] hover:underline ml-1">culture@trip.com</a>.
        <br />
        Thank you for your understanding and support!
      </>
    ),
    modalBtn: 'Understood',
    loginTitle: 'Service Login',
    loginUser: 'Username',
    loginPass: 'Password',
    loginDomain: 'Domain',
    loginBtn: 'Login',
    offlinePage: 'Offline Page (No Login)',
    cantLogin: 'Cannot Login',
    emergency: 'Emergency',
    newsTitle: 'Company News',
    newsMore: 'More',
    helpdeskTitle: 'IT Helpdesk Channel',
    helpdeskDesc: 'Permissions / Windows Account / Hardware & Software / Phone Issues'
  }
};

export default function App() {
  const [showModal, setShowModal] = useState(true);
  const [lang, setLang] = useState<'en' | 'zh'>('en');

  const t = translations[lang];

  const toggleLang = (e: React.MouseEvent) => {
    e.preventDefault();
    const newLang = lang === 'en' ? 'zh' : 'en';
    setLang(newLang);
    if (newLang === 'zh') {
      setShowModal(true);
    }
  };

  return (
    <div className="min-h-screen bg-[#f5f7fa] font-sans">
      {/* Mock Header */}
      <header className="bg-[#1e88e5] text-white flex items-center justify-between px-6 py-3">
        <div className="flex items-center space-x-8">
          <div className="text-3xl font-bold italic tracking-tighter">Home</div>
          <nav className="hidden md:flex space-x-6 text-sm font-medium">
            {t.nav.map((item, idx) => (
              <a key={idx} href="#" className="hover:text-blue-200 flex items-center">
                {item.name} {item.hasDropdown && <ChevronRight size={14} className="ml-1 rotate-90" />}
              </a>
            ))}
          </nav>
        </div>
        <div className="flex items-center space-x-6">
          <div className="bg-white rounded flex overflow-hidden shadow-inner">
            <div className="flex items-center pl-2 text-gray-400">
              <Search size={16} />
            </div>
            <input type="text" placeholder={t.searchPlaceholder} className="px-2 py-1.5 text-black outline-none text-sm w-48" />
            <button className="bg-[#85bdf0] px-4 py-1.5 text-sm hover:bg-blue-400 transition-colors text-white italic">{t.searchBtn}</button>
          </div>
          <div className="text-sm flex items-center space-x-2">
            <a href="#" className="hover:text-blue-200">{t.site}</a>
            <span className="text-blue-300">|</span>
            <a href="#" onClick={toggleLang} className="hover:text-blue-200 cursor-pointer">{t.langToggle}</a>
          </div>
        </div>
      </header>

      {/* Persistent Top Banner Notification */}
      <div className="bg-[#e6d0b3] text-[#a03000] px-6 py-3 text-sm leading-relaxed border-b border-[#d4b996]">
        {t.banner}
      </div>

      {/* Mock Content */}
      <main className="max-w-[1200px] mx-auto p-6 grid grid-cols-1 lg:grid-cols-3 gap-6">
        <div className="lg:col-span-2 space-y-6">
          <div className="bg-gradient-to-r from-blue-100 to-blue-50 p-8 rounded-lg shadow-sm h-[200px] flex items-center justify-center text-blue-800 border border-blue-100 relative overflow-hidden">
            <div className="absolute inset-0 opacity-20 bg-[url('https://picsum.photos/seed/banner/1200/400')] bg-cover bg-center mix-blend-overlay"></div>
            <h1 className="text-4xl font-black italic relative z-10 drop-shadow-sm">Trip Careers Exploration Program</h1>
          </div>
          
          <div className="bg-white p-6 rounded-lg shadow-sm min-h-[400px]">
            <div className="flex justify-between items-center mb-6 border-b pb-2">
              <h2 className="text-xl font-bold text-gray-800">{t.newsTitle}</h2>
              <a href="#" className="text-sm text-gray-500 hover:text-blue-600 flex items-center border rounded px-2 py-1">{t.newsMore} <ChevronRight size={14} /></a>
            </div>
            <div className="grid grid-cols-2 gap-6">
              <div className="space-y-3">
                <img src="https://picsum.photos/seed/news1/600/400" alt="News" className="w-full h-48 object-cover rounded-md" />
                <h3 className="font-bold text-lg leading-tight">澳大利亚总理到访携程集团</h3>
                <p className="text-sm text-gray-500 line-clamp-2">7月13日，澳大利亚总理安东尼·阿尔巴尼斯(Anthony A...)访问携程集团总部...</p>
              </div>
              <div className="space-y-4">
                {[1, 2, 3].map((i) => (
                  <div key={i} className="flex gap-4 group cursor-pointer">
                    <img src={`https://picsum.photos/seed/news${i+1}/200/150`} alt="News" className="w-24 h-20 object-cover rounded" />
                    <div>
                      <h4 className="font-medium text-sm group-hover:text-blue-600 transition-colors line-clamp-2">携程商旅与伊利集团签署战略协议，助力中国健康食品走向世界</h4>
                      <p className="text-xs text-gray-400 mt-2">8月 4, 2025</p>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
        
        <div className="space-y-6">
          <div className="bg-white p-6 rounded-lg shadow-sm">
            <h2 className="text-lg font-bold mb-6 text-gray-800">{t.loginTitle}</h2>
            <div className="space-y-4">
              <div className="flex border rounded-md overflow-hidden focus-within:border-blue-500 focus-within:ring-1 focus-within:ring-blue-500">
                <div className="bg-gray-50 px-4 py-2 text-gray-600 text-sm border-r w-24 flex items-center justify-center">{t.loginUser}</div>
                <input type="text" className="flex-1 p-2 outline-none text-sm" />
              </div>
              <div className="flex border rounded-md overflow-hidden focus-within:border-blue-500 focus-within:ring-1 focus-within:ring-blue-500">
                <div className="bg-gray-50 px-4 py-2 text-gray-600 text-sm border-r w-24 flex items-center justify-center">{t.loginPass}</div>
                <input type="password" className="flex-1 p-2 outline-none text-sm" />
              </div>
              <div className="flex border rounded-md overflow-hidden focus-within:border-blue-500 focus-within:ring-1 focus-within:ring-blue-500">
                <div className="bg-gray-50 px-4 py-2 text-gray-600 text-sm border-r w-24 flex items-center justify-center">{t.loginDomain}</div>
                <input type="text" defaultValue="cn1" className="flex-1 p-2 outline-none text-sm" />
              </div>
              <button className="w-full bg-[#ff6b00] text-white py-2.5 rounded font-bold hover:bg-[#e66000] transition-colors mt-2">{t.loginBtn}</button>
              <div className="flex justify-between text-xs mt-4">
                <a href="#" className="text-red-500 hover:underline">{t.offlinePage}</a>
                <div className="space-x-4">
                  <a href="#" className="text-blue-600 hover:underline">{t.cantLogin}</a>
                  <a href="#" className="text-blue-600 hover:underline">{t.emergency}</a>
                </div>
              </div>
            </div>
          </div>
          
          <div className="bg-[#1e88e5] text-white rounded-lg shadow-sm overflow-hidden">
            <div className="p-4 flex justify-between items-center cursor-pointer hover:bg-blue-600 transition-colors">
              <div className="flex items-center space-x-2">
                <div className="font-bold text-lg">H</div>
                <div className="font-medium">{t.helpdeskTitle}</div>
              </div>
              <ChevronRight size={20} />
            </div>
            <div className="bg-blue-500 px-4 py-2 text-xs text-blue-100">
              {t.helpdeskDesc}
            </div>
            <div className="bg-white text-gray-700 p-4 grid grid-cols-2 gap-y-4 text-sm">
              <a href="#" className="hover:text-blue-600">Account Unlock</a>
              <a href="#" className="hover:text-blue-600">Change Password</a>
              <a href="#" className="hover:text-blue-600">IM Issue</a>
              <a href="#" className="hover:text-blue-600">New Hire Guide</a>
              <a href="#" className="hover:text-blue-600">Software Issue</a>
              <a href="#" className="hover:text-blue-600">Email Issue</a>
            </div>
          </div>
        </div>
      </main>

      {/* Full Page Modal Overlay */}
      <AnimatePresence>
        {showModal && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 backdrop-blur-sm p-4 md:p-6"
          >
            <motion.div
              initial={{ scale: 0.95, opacity: 0, y: 20 }}
              animate={{ scale: 1, opacity: 1, y: 0 }}
              exit={{ scale: 0.95, opacity: 0, y: 20 }}
              transition={{ type: "spring", duration: 0.5, bounce: 0.3 }}
              className="bg-white rounded-xl shadow-2xl max-w-3xl w-full overflow-hidden border border-gray-100"
            >
              {/* Header */}
              <div className="bg-[#fff8f3] border-b border-[#ffeadd] px-6 py-5 flex items-center space-x-3">
                <div className="bg-[#ffeedd] p-2 rounded-full text-[#ff6b00]">
                  <AlertCircle size={24} strokeWidth={2.5} />
                </div>
                <h3 className="text-xl font-bold text-gray-900">{t.modalTitle}</h3>
              </div>
              
              {/* Body */}
              <div className="p-6 md:p-8">
                <div className="text-gray-700 leading-relaxed space-y-5 text-[15px]">
                  <p>
                    {t.modalGreeting}
                  </p>
                  <p>
                    {t.modalP1}
                  </p>
                  
                  <div className="bg-red-50 border-l-4 border-red-500 p-4 rounded-r-md">
                    <p className="font-bold text-red-700">
                      {t.modalHighlight}
                    </p>
                  </div>
                  
                  <p className="text-red-600 font-medium">
                    {t.modalWarning}
                  </p>
                  
                  <p>
                    {t.modalP2}
                  </p>
                  
                  <div className="bg-gray-50 p-4 rounded-lg border border-gray-200 flex items-center break-all">
                    <a 
                      href="https://applink.larkenterprise.com/client/workplace/open" 
                      target="_blank" 
                      rel="noopener noreferrer"
                      className="text-[#1e88e5] hover:text-blue-800 hover:underline font-medium flex items-center"
                    >
                      https://applink.larkenterprise.com/client/workplace/open
                      <ExternalLink size={16} className="ml-2 shrink-0" />
                    </a>
                  </div>
                  
                  <p className="text-gray-500 text-sm pt-2">
                    {t.modalP3}
                  </p>
                </div>
              </div>
              
              {/* Footer */}
              <div className="bg-gray-50 px-6 py-4 flex justify-end border-t border-gray-100">
                <button
                  onClick={() => setShowModal(false)}
                  className="bg-[#1e88e5] hover:bg-blue-700 text-white px-8 py-2.5 rounded-lg font-medium transition-all shadow-sm hover:shadow active:scale-95 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:ring-offset-2"
                >
                  {t.modalBtn}
                </button>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
