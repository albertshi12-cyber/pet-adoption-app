import { useState } from 'react';
import { X, Home, Building2, PawPrint, Cat, ArrowRight, ArrowLeft, CheckCircle2, Briefcase, Clock, Activity } from 'lucide-react';
import { submitApplication } from '../lib/api';

export default function ApplyScreen({ setScreen, petId }: { setScreen: (s: string, id?: string) => void, petId?: string | null }) {
  const [step, setStep] = useState(1);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const totalSteps = 3;

  // Form State
  const [homeType, setHomeType] = useState('独立房屋');
  const [yardType, setYardType] = useState('没有院子');
  const [workSchedule, setWorkSchedule] = useState('全职在家工作');
  const [activityLevel, setActivityLevel] = useState('中等活跃');

  const handleSubmit = async () => {
    setIsSubmitting(true);
    try {
      await submitApplication({
        pet_id: petId || '00000000-0000-0000-0000-000000000000',
        home_type: homeType,
        yard_type: yardType,
        other_pets: { cats: 1, dogs: 0 },
        work_schedule: workSchedule,
        activity_level: activityLevel
      });
      setScreen('home');
    } catch (err) {
      console.error(err);
      alert('提交失败，请重试');
    } finally {
      setIsSubmitting(false);
    }
  };

  const handleNext = () => {
    if (step < totalSteps) setStep(step + 1);
  };

  const handleBack = () => {
    if (step > 1) setStep(step - 1);
    else setScreen('home');
  };

  return (
    <div className="min-h-screen pb-32 bg-background">
      {/* Top Navigation Anchor */}
      <header className="fixed top-0 w-full z-50 bg-orange-50/80 dark:bg-stone-900/80 backdrop-blur-xl shadow-sm shadow-orange-900/5">
        <div className="flex items-center justify-between px-6 h-16 w-full max-w-screen-xl mx-auto">
          <button onClick={handleBack} className="p-2 hover:bg-orange-100/50 transition-colors rounded-full">
            {step === 1 ? <X className="text-orange-900" size={24} /> : <ArrowLeft className="text-orange-900" size={24} />}
          </button>
          <h1 className="font-headline text-xl font-bold text-orange-900 tracking-tight">领养申请</h1>
          <div className="w-10 h-10 rounded-full bg-surface-container overflow-hidden">
            <img alt="用户头像" className="w-full h-full object-cover" src="https://lh3.googleusercontent.com/aida-public/AB6AXuD4NWAhZNZiydcN25mWm_bSWIrIvc90sDtR4YisYkxBKvrBBXDN0ye8ud63n66kmYdwJYLneBOhBtZzgrdWR0LUJO_OpyTD6273pj2V276Ok7r0pyeR5TewGShx787oEFN6bp7OvTKklV4NTZcZ5z5wWHzvRF7kw_jIkKFiMkNzI1kJixN-c6SAcX_YPLDuAU86smzOMqAPUnEXMVJj8lT2qpgz_qpWottG4GTu01XYbxs8ia7yMYJhFt1fTSaPstVyogu0bNa3R-Dy" />
          </div>
        </div>
      </header>

      <main className="mt-24 px-6 max-w-2xl mx-auto">
        {/* Progress Indicator */}
        <div className="mb-12">
          <div className="flex justify-between items-end mb-4">
            <div>
              <span className="text-primary font-bold text-sm tracking-widest uppercase">第 {step} 步 (共 {totalSteps} 步)</span>
              <h2 className="text-3xl font-extrabold text-on-surface mt-1">
                {step === 1 && "关于您的家"}
                {step === 2 && "您的生活方式"}
                {step === 3 && "审核与提交"}
              </h2>
            </div>
            <div className="text-on-surface-variant font-medium text-sm">已完成 {Math.round((step / totalSteps) * 100)}%</div>
          </div>
          <div className="h-3 w-full bg-surface-container rounded-full overflow-hidden">
            <div className={`h-full bg-primary rounded-full transition-all duration-500`} style={{ width: `${(step / totalSteps) * 100}%` }}></div>
          </div>
        </div>

        {/* Form Section */}
        <div className="space-y-10">
          {step === 1 && (
            <>
              {/* Hero Illustration Card */}
              <div className="relative h-48 rounded-lg overflow-hidden mb-12 shadow-sm">
                <img alt="温馨的家" className="w-full h-full object-cover" src="https://lh3.googleusercontent.com/aida-public/AB6AXuCEBNv-_Q_l2P-XMX7O9DVUpugWPjnSWZx_g8uOO-aYCn9bYHAMvho7c9XeKlBjTdXML9H7vLb-BGaqc-LZ4ZTa6RVNCcnSNpeg1sn182iX7OCCWSR_1aoqIVEvKS3EB4pYyNwAGayMYAVuuLsFbb0CToG89K_WLz5chCrxGqtwp__Zk_bCG1YRwTrsgRUJb-aiOzpUYowgY-vDfgAghcEEKO8uo5uHrnHm2JzN0Ztdu-QfthDOdoy4US04kHbskMyy9zW8yQxVwi_1" />
                <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent"></div>
                <div className="absolute bottom-4 left-6">
                  <p className="text-white font-medium text-lg italic">“家是有心（和爪印）的地方。”</p>
                </div>
              </div>

              {/* Question 1: Home Type */}
              <section className="space-y-4">
                <label className="block text-xl font-bold text-on-surface tracking-tight">房屋类型</label>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <button className="flex items-center p-5 rounded-lg border-2 border-primary bg-surface-container-lowest shadow-sm text-left group transition-all">
                    <div className="w-12 h-12 rounded-full bg-primary-container flex items-center justify-center mr-4">
                      <Home className="text-on-primary-container" size={24} />
                    </div>
                    <div>
                      <span className="block font-bold text-on-surface">独立房屋</span>
                      <span className="text-sm text-on-surface-variant">独立屋或半独立屋</span>
                    </div>
                  </button>
                  <button className="flex items-center p-5 rounded-lg border-2 border-transparent bg-surface-container-low text-left hover:bg-surface-container-high transition-all">
                    <div className="w-12 h-12 rounded-full bg-surface-variant flex items-center justify-center mr-4">
                      <Building2 className="text-on-surface-variant" size={24} />
                    </div>
                    <div>
                      <span className="block font-bold text-on-surface">公寓</span>
                      <span className="text-sm text-on-surface-variant">普通公寓或高级公寓</span>
                    </div>
                  </button>
                </div>
              </section>

              {/* Question 2: Yard */}
              <section className="space-y-4">
                <label className="block text-xl font-bold text-on-surface tracking-tight">是否有院子？</label>
                <div className="flex flex-wrap gap-3">
                  <button className="px-8 py-3 rounded-full bg-surface-container-low font-semibold text-on-surface hover:bg-primary-container/30 transition-colors">是，全封闭围栏</button>
                  <button className="px-8 py-3 rounded-full bg-surface-container-low font-semibold text-on-surface hover:bg-primary-container/30 transition-colors">是，部分封闭围栏</button>
                  <button className="px-8 py-3 rounded-full bg-primary text-on-primary font-semibold shadow-md">没有院子</button>
                  <button className="px-8 py-3 rounded-full bg-surface-container-low font-semibold text-on-surface hover:bg-primary-container/30 transition-colors">附近有公共公园</button>
                </div>
                <p className="text-sm text-on-surface-variant italic pl-1">别担心！通过定期的户外散步，许多宠物在没有院子的家中也能生活得很好。</p>
              </section>

              {/* Question 3: Other Pets */}
              <section className="space-y-4">
                <label className="block text-xl font-bold text-on-surface tracking-tight">其他宠物</label>
                <div className="bg-surface-container p-6 rounded-lg space-y-4">
                  <div className="flex items-center justify-between p-4 bg-surface-container-lowest rounded-md">
                    <div className="flex items-center">
                      <PawPrint className="text-primary mr-3" size={20} />
                      <span className="font-medium">狗狗</span>
                    </div>
                    <div className="flex items-center gap-4">
                      <button className="w-8 h-8 rounded-full border border-outline-variant flex items-center justify-center text-on-surface-variant">-</button>
                      <span className="font-bold w-4 text-center">0</span>
                      <button className="w-8 h-8 rounded-full bg-primary text-on-primary flex items-center justify-center">+</button>
                    </div>
                  </div>
                  <div className="flex items-center justify-between p-4 bg-surface-container-lowest rounded-md">
                    <div className="flex items-center">
                      <Cat className="text-secondary mr-3" size={20} />
                      <span className="font-medium">猫咪</span>
                    </div>
                    <div className="flex items-center gap-4">
                      <button className="w-8 h-8 rounded-full border border-outline-variant flex items-center justify-center text-on-surface-variant">-</button>
                      <span className="font-bold w-4 text-center">1</span>
                      <button className="w-8 h-8 rounded-full bg-primary text-on-primary flex items-center justify-center">+</button>
                    </div>
                  </div>
                  <div className="pt-2">
                    <label className="block text-sm font-bold text-on-surface-variant mb-2 px-1">还有其他动物吗？（鸟类、兔子等）</label>
                    <textarea className="w-full bg-surface-container-highest border-none rounded-lg focus:ring-2 focus:ring-primary/40 p-4 text-on-surface placeholder:text-on-surface-variant/60" placeholder="简单介绍一下它们..." rows={3}></textarea>
                  </div>
                </div>
              </section>
            </>
          )}

          {step === 2 && (
            <>
              {/* Question 4: Work Schedule */}
              <section className="space-y-4">
                <label className="block text-xl font-bold text-on-surface tracking-tight">您的工作安排</label>
                <div className="grid grid-cols-1 gap-4">
                  <button className="flex items-center p-5 rounded-lg border-2 border-primary bg-surface-container-lowest shadow-sm text-left group transition-all">
                    <div className="w-12 h-12 rounded-full bg-primary-container flex items-center justify-center mr-4">
                      <Home className="text-on-primary-container" size={24} />
                    </div>
                    <div>
                      <span className="block font-bold text-on-surface">全职在家工作</span>
                      <span className="text-sm text-on-surface-variant">大部分时间都在家</span>
                    </div>
                  </button>
                  <button className="flex items-center p-5 rounded-lg border-2 border-transparent bg-surface-container-low text-left hover:bg-surface-container-high transition-all">
                    <div className="w-12 h-12 rounded-full bg-surface-variant flex items-center justify-center mr-4">
                      <Briefcase className="text-on-surface-variant" size={24} />
                    </div>
                    <div>
                      <span className="block font-bold text-on-surface">混合办公</span>
                      <span className="text-sm text-on-surface-variant">部分时间在家，部分时间在办公室</span>
                    </div>
                  </button>
                  <button className="flex items-center p-5 rounded-lg border-2 border-transparent bg-surface-container-low text-left hover:bg-surface-container-high transition-all">
                    <div className="w-12 h-12 rounded-full bg-surface-variant flex items-center justify-center mr-4">
                      <Clock className="text-on-surface-variant" size={24} />
                    </div>
                    <div>
                      <span className="block font-bold text-on-surface">全职在办公室</span>
                      <span className="text-sm text-on-surface-variant">工作日白天通常不在家</span>
                    </div>
                  </button>
                </div>
              </section>

              {/* Question 5: Activity Level */}
              <section className="space-y-4">
                <label className="block text-xl font-bold text-on-surface tracking-tight">您的活动水平</label>
                <div className="flex flex-col gap-3">
                  <label className="flex items-center p-4 bg-surface-container-low rounded-lg cursor-pointer hover:bg-surface-container transition-colors">
                    <input type="radio" name="activity" className="w-5 h-5 text-primary focus:ring-primary border-outline" />
                    <div className="ml-4">
                      <span className="block font-bold text-on-surface">非常活跃</span>
                      <span className="text-sm text-on-surface-variant">喜欢长途徒步、跑步和户外探险</span>
                    </div>
                  </label>
                  <label className="flex items-center p-4 bg-surface-container-lowest border-2 border-primary rounded-lg cursor-pointer shadow-sm">
                    <input type="radio" name="activity" defaultChecked className="w-5 h-5 text-primary focus:ring-primary border-outline" />
                    <div className="ml-4">
                      <span className="block font-bold text-on-surface">中等活跃</span>
                      <span className="text-sm text-on-surface-variant">每天散步，周末偶尔去公园</span>
                    </div>
                  </label>
                  <label className="flex items-center p-4 bg-surface-container-low rounded-lg cursor-pointer hover:bg-surface-container transition-colors">
                    <input type="radio" name="activity" className="w-5 h-5 text-primary focus:ring-primary border-outline" />
                    <div className="ml-4">
                      <span className="block font-bold text-on-surface">比较宅</span>
                      <span className="text-sm text-on-surface-variant">喜欢在家里放松，偶尔短途散步</span>
                    </div>
                  </label>
                </div>
              </section>
            </>
          )}

          {step === 3 && (
            <>
              {/* Review Section */}
              <div className="bg-surface-container-lowest p-8 rounded-xl shadow-sm border border-outline-variant/10 text-center">
                <div className="w-20 h-20 bg-primary-container rounded-full flex items-center justify-center mx-auto mb-6">
                  <CheckCircle2 className="text-primary" size={40} />
                </div>
                <h3 className="text-2xl font-bold text-on-surface mb-2">准备好提交了吗？</h3>
                <p className="text-on-surface-variant mb-8">请仔细检查您的信息。提交后，我们的团队将在 48 小时内与您联系。</p>
                
                <div className="text-left space-y-4 bg-surface-container-low p-6 rounded-lg">
                  <div className="flex justify-between border-b border-outline-variant/20 pb-4">
                    <span className="text-on-surface-variant">房屋类型</span>
                    <span className="font-bold text-on-surface">独立房屋</span>
                  </div>
                  <div className="flex justify-between border-b border-outline-variant/20 pb-4">
                    <span className="text-on-surface-variant">院子</span>
                    <span className="font-bold text-on-surface">没有院子</span>
                  </div>
                  <div className="flex justify-between border-b border-outline-variant/20 pb-4">
                    <span className="text-on-surface-variant">其他宠物</span>
                    <span className="font-bold text-on-surface">1 只猫</span>
                  </div>
                  <div className="flex justify-between border-b border-outline-variant/20 pb-4">
                    <span className="text-on-surface-variant">工作安排</span>
                    <span className="font-bold text-on-surface">全职在家工作</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-on-surface-variant">活动水平</span>
                    <span className="font-bold text-on-surface">中等活跃</span>
                  </div>
                </div>
              </div>
            </>
          )}
        </div>
      </main>

      {/* Bottom Action Bar */}
      <footer className="fixed bottom-0 left-0 w-full h-24 bg-white/80 dark:bg-stone-950/80 backdrop-blur-xl flex items-center justify-center px-6 pb-4 z-50 shadow-[0_-8px_32px_rgba(53,50,47,0.06)]">
        <div className="max-w-2xl w-full flex items-center justify-between gap-4">
          <button onClick={handleBack} className="px-8 py-3 rounded-full font-bold text-on-surface-variant hover:bg-surface-container transition-colors">
            {step === 1 ? '取消' : '返回'}
          </button>
          <button disabled={isSubmitting} onClick={step === totalSteps ? handleSubmit : handleNext} className="flex-1 max-w-xs bg-gradient-to-br from-primary to-primary-fixed text-on-primary py-4 px-10 rounded-full font-bold text-lg shadow-lg shadow-primary/20 flex items-center justify-center gap-2 active:scale-95 transition-transform disabled:opacity-50">
            <span>{step === totalSteps ? (isSubmitting ? '提交中...' : '提交申请') : '继续下一步'}</span>
            {step !== totalSteps && <ArrowRight size={20} />}
          </button>
        </div>
      </footer>
    </div>
  );
}
