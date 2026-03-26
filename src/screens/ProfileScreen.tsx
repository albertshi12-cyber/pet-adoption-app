import { Menu, Star, BadgeCheck, HeartHandshake, UserPen, BellRing, ShieldCheck, LogOut, ChevronRight } from 'lucide-react';
import BottomNav from '../components/BottomNav';

export default function ProfileScreen({ setScreen }: { setScreen: (s: string) => void }) {
  return (
    <div className="bg-background text-on-background selection:bg-primary-container selection:text-on-primary-container pb-32">
      {/* TopAppBar */}
      <header className="fixed top-0 w-full z-50 bg-orange-50/80 dark:bg-stone-900/80 backdrop-blur-xl shadow-sm dark:shadow-none shadow-orange-900/5">
        <div className="flex items-center justify-between px-6 h-16 w-full max-w-screen-xl mx-auto">
          <button className="p-2 hover:bg-orange-100/50 dark:hover:bg-stone-800 transition-colors rounded-full">
            <Menu className="text-orange-900 dark:text-orange-200" size={24} />
          </button>
          <h1 className="text-xl font-bold text-orange-900 dark:text-orange-400 tracking-tight font-headline">数字避风港</h1>
          <div className="h-10 w-10 rounded-full overflow-hidden border-2 border-primary-container">
            <img alt="个人资料" className="h-full w-full object-cover" src="https://lh3.googleusercontent.com/aida-public/AB6AXuBiNa4bfKavJjNahLemwYLpSgeGAr1TTgI4QmEP2RVzI-OxN1ds9seQrvVdVLHnlNTEENvbOLfvZveC2YL_cnE2YFZ5Y_nLpqwG-rErNlULEVF2wXVLihYBBq3yZXLTanMelmAzmYDI_hsawhxdwWuC8M91JV5uRoaiLLVSZBeB9hNS6tpfVFJ8ds3BTiamzN5b6DkSvPpTB1q3viIgFH0cI9dDvX4OKCy80HA5EkW_6oyayen8itjN706fNJKbXbjGZ-ldJm2B0ie-" />
          </div>
        </div>
      </header>

      <main className="pt-24 pb-32 px-6 max-w-screen-xl mx-auto">
        {/* Profile Hero Section */}
        <section className="mb-16 flex flex-col md:flex-row items-center gap-8 md:gap-12">
          <div className="relative group">
            <div className="w-40 h-40 md:w-56 md:h-56 rounded-xl overflow-hidden shadow-2xl shadow-primary/10">
              <img alt="个人资料大图" className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110" src="https://lh3.googleusercontent.com/aida-public/AB6AXuCB2sgCwJvzoCzSP6YUQCP0XI547qjhwOmim-7iBHpgCdMsWuGgp5oABOR_lNZrnTu1-Z8iIZkrA3aLgDEj-mUaD2mVGvF8FjG39-q9h1ZiTir6ZH-EZt5Oj7EalC0CoxKK08Af2mQdTVhdpy-MQfU50G-p0B7fP4-MuMF7EbofAznklrk1FYE5jnyE_wHsfNbVt0xur0hJO1HCgHb5Dj1I9L2YOCCAgjveQTU4FCog2-eukXirHOZMasPlXooxFB50KJU8aLD6x6Zk" />
            </div>
            {/* Badge Overlay */}
            <div className="absolute -bottom-4 -right-4 bg-tertiary-container text-on-tertiary-fixed px-4 py-2 rounded-full flex items-center gap-2 shadow-lg font-bold text-sm tracking-wide">
              <Star size={16} fill="currentColor" />
              未来的宠物家长
            </div>
          </div>
          <div className="flex-1 text-center md:text-left">
            <h2 className="text-4xl md:text-5xl font-extrabold text-on-surface mb-2 tracking-tight">埃琳娜·索恩</h2>
            <p className="text-on-surface-variant text-lg mb-6 leading-relaxed max-w-md">“正在寻找一个需要家的伴侣，就像我需要一个毛茸茸的朋友一样。”</p>
            <div className="flex flex-wrap justify-center md:justify-start gap-3">
              <span className="px-5 py-2 rounded-full bg-surface-container-high text-on-surface text-sm font-semibold">2023年10月加入</span>
              <span className="px-5 py-2 rounded-full bg-secondary-container text-on-secondary-container text-sm font-semibold flex items-center gap-2">
                <BadgeCheck size={16} fill="currentColor" className="text-secondary" /> 已认证领养人
              </span>
            </div>
          </div>
        </section>

        {/* Application Status Section */}
        <section className="mb-16">
          <div className="flex items-center justify-between mb-8">
            <h3 className="text-2xl font-bold text-on-surface">申请状态</h3>
            <button className="text-primary font-bold text-sm hover:underline">查看所有历史</button>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {/* Status Card 1 */}
            <div className="bg-surface-container-lowest p-8 rounded-lg shadow-sm border border-outline-variant/10 flex flex-col justify-between min-h-[220px]">
              <div className="flex items-start justify-between">
                <div className="w-14 h-14 rounded-full overflow-hidden bg-surface-variant">
                  <img alt="宠物缩略图" className="w-full h-full object-cover" src="https://lh3.googleusercontent.com/aida-public/AB6AXuCoaMTnnZmsm4130Vk-awKf-AzXvPhL-C2sRYBt7qKzwQaai2JHDzpCEu2im9ifVl_8YaIsNq2jFTPOn7Yz11MzEJ6L2WzOXHXXIiA6Z6xwkoZFfYrnfVQaSaKLxqbbaqimE-zN3dCRa9MNVvS4Ug8lLs3yZFUc-UaZMvlL9h1QGOIMONFfOq9BzoA3mi9e7iZIQA9rZBn_e7kbRAr0sFJBicoSJlHFua_y-bNWRBQNe-5KPfVpKqCnqc5Iqnu02p_67i9-a9eXJ3NL" />
                </div>
                <span className="px-3 py-1 bg-tertiary-container/30 text-tertiary font-bold text-xs rounded-full uppercase tracking-widest">审核中</span>
              </div>
              <div>
                <h4 className="text-xl font-bold mt-4">库珀 (Cooper)</h4>
                <p className="text-sm text-on-surface-variant">金毛寻回犬混血 • 最终面试阶段</p>
              </div>
              <div className="mt-4 w-full bg-surface-container h-2 rounded-full overflow-hidden">
                <div className="bg-tertiary h-full w-[75%] rounded-full"></div>
              </div>
            </div>
            {/* Status Card 2 */}
            <div className="bg-surface-container-lowest p-8 rounded-lg shadow-sm border border-outline-variant/10 flex flex-col justify-between min-h-[220px]">
              <div className="flex items-start justify-between">
                <div className="w-14 h-14 rounded-full overflow-hidden bg-surface-variant">
                  <img alt="宠物缩略图" className="w-full h-full object-cover" src="https://lh3.googleusercontent.com/aida-public/AB6AXuCW7Mblm75AN-TABU-4tv9JBncwV7ewcTdN7jm4Ej0TE79-S7wgcOa_jitI6LM-Acxx5DdIoYAohney0Id_KMOFhjvCQVlF_7oen8DWk0a_PDZrKC-CYezOckE_qz5nQ-nQjezcpJ6ZgfooKi2MdlNo0Au0HINywP8vlWyo2Vn8C3qujodetodzgLnILG6ClZWvrgXu3J8QQ2muOuBxc3Vgl3sMqeerDi6Y6nlTjFTquFms_YK02e4HEyeKow0kmBPpCi_KQK5AnPMZ" />
                </div>
                <span className="px-3 py-1 bg-secondary-container/50 text-secondary font-bold text-xs rounded-full uppercase tracking-widest">背景调查</span>
              </div>
              <div>
                <h4 className="text-xl font-bold mt-4">露娜 (Luna)</h4>
                <p className="text-sm text-on-surface-variant">家养短毛猫 • 正在联系推荐人</p>
              </div>
              <div className="mt-4 w-full bg-surface-container h-2 rounded-full overflow-hidden">
                <div className="bg-secondary h-full w-[40%] rounded-full"></div>
              </div>
            </div>
            {/* Ad Banner Card */}
            <div className="bg-primary p-8 rounded-lg shadow-xl shadow-primary/20 flex flex-col justify-center items-center text-center text-on-primary">
              <HeartHandshake size={48} className="mb-4" fill="currentColor" />
              <h4 className="text-xl font-bold mb-2">准备好见面了吗？</h4>
              <p className="text-sm opacity-90 mb-6">您的家庭访问已安排在本周六下午 2:00。</p>
              <button className="bg-primary-container text-on-primary-container px-6 py-3 rounded-full font-bold text-sm w-full hover:scale-95 transition-transform">确认预约</button>
            </div>
          </div>
        </section>

        {/* Profile Settings Links */}
        <section className="max-w-2xl mt-12">
          <h3 className="text-2xl font-bold text-on-surface mb-6">账号设置</h3>
          <div className="space-y-4">
            <a className="flex items-center justify-between p-6 bg-surface-container-low rounded-lg hover:bg-surface-container transition-colors group" href="#">
              <div className="flex items-center gap-4">
                <span className="p-3 bg-white rounded-full"><UserPen className="text-primary" size={24} /></span>
                <span className="font-bold text-on-surface">编辑个人信息</span>
              </div>
              <ChevronRight className="text-outline group-hover:translate-x-1 transition-transform" size={24} />
            </a>
            <a className="flex items-center justify-between p-6 bg-surface-container-low rounded-lg hover:bg-surface-container transition-colors group" href="#">
              <div className="flex items-center gap-4">
                <span className="p-3 bg-white rounded-full"><BellRing className="text-primary" size={24} /></span>
                <span className="font-bold text-on-surface">通知偏好</span>
              </div>
              <ChevronRight className="text-outline group-hover:translate-x-1 transition-transform" size={24} />
            </a>
            <a className="flex items-center justify-between p-6 bg-surface-container-low rounded-lg hover:bg-surface-container transition-colors group" href="#">
              <div className="flex items-center gap-4">
                <span className="p-3 bg-white rounded-full"><ShieldCheck className="text-primary" size={24} /></span>
                <span className="font-bold text-on-surface">隐私与安全</span>
              </div>
              <ChevronRight className="text-outline group-hover:translate-x-1 transition-transform" size={24} />
            </a>
            <a className="flex items-center justify-between p-6 bg-surface-container-low rounded-lg hover:bg-surface-container transition-colors group" href="#">
              <div className="flex items-center gap-4">
                <span className="p-3 bg-white rounded-full"><LogOut className="text-error" size={24} /></span>
                <span className="font-bold text-error">退出登录</span>
              </div>
            </a>
          </div>
        </section>
      </main>

      <BottomNav currentScreen="profile" setScreen={setScreen} />
    </div>
  );
}
