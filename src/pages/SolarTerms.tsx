import { useEffect, useRef, useState } from 'react';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import Navigation from '@/components/custom/Navigation';

gsap.registerPlugin(ScrollTrigger);

const solarTerms = [
  { name: '立春', season: '春', meaning: '春季开始', goWisdom: '布局之始，谋定而后动' },
  { name: '雨水', season: '春', meaning: '降雨开始', goWisdom: '润物无声，蓄势待发' },
  { name: '惊蛰', season: '春', meaning: '春雷始鸣', goWisdom: '时机成熟，当机立断' },
  { name: '春分', season: '春', meaning: '昼夜平分', goWisdom: '平衡之道，攻守兼备' },
  { name: '清明', season: '春', meaning: '天清地明', goWisdom: '明察秋毫，审时度势' },
  { name: '谷雨', season: '春', meaning: '雨生百谷', goWisdom: '厚积薄发，积淀实力' },
  { name: '立夏', season: '夏', meaning: '夏季开始', goWisdom: '中盘激战，全力以赴' },
  { name: '小满', season: '夏', meaning: '麦粒饱满', goWisdom: '稳扎稳打，步步为营' },
  { name: '芒种', season: '夏', meaning: '麦类成熟', goWisdom: '收获之时，巩固成果' },
  { name: '夏至', season: '夏', meaning: '白昼最长', goWisdom: '巅峰对决，全力以赴' },
  { name: '小暑', season: '夏', meaning: '气候炎热', goWisdom: '沉着应对，不急不躁' },
  { name: '大暑', season: '夏', meaning: '一年最热', goWisdom: '逆境坚持，等待转机' },
  { name: '立秋', season: '秋', meaning: '秋季开始', goWisdom: '官子阶段，精打细算' },
  { name: '处暑', season: '秋', meaning: '暑气结束', goWisdom: '收敛锋芒，稳固阵地' },
  { name: '白露', season: '秋', meaning: '天气转凉', goWisdom: '明察秋毫，捕捉战机' },
  { name: '秋分', season: '秋', meaning: '昼夜平分', goWisdom: '胜负关键，谨慎行事' },
  { name: '寒露', season: '秋', meaning: '露水寒冷', goWisdom: '形势严峻，稳扎稳打' },
  { name: '霜降', season: '秋', meaning: '开始有霜', goWisdom: '最后冲刺，全力以赴' },
  { name: '立冬', season: '冬', meaning: '冬季开始', goWisdom: '终局已定，总结得失' },
  { name: '小雪', season: '冬', meaning: '开始下雪', goWisdom: '静观其变，等待时机' },
  { name: '大雪', season: '冬', meaning: '雪量增大', goWisdom: '深藏不露，积蓄力量' },
  { name: '冬至', season: '冬', meaning: '白昼最短', goWisdom: '至暗时刻，黎明将至' },
  { name: '小寒', season: '冬', meaning: '气候寒冷', goWisdom: '坚守阵地，等待春天' },
  { name: '大寒', season: '冬', meaning: '一年最冷', goWisdom: '周而复始，新的开始' },
];

const seasonColors: Record<string, string> = {
  '春': '#7CB342',
  '夏': '#FFB300',
  '秋': '#E64A19',
  '冬': '#5E7A8B'
};

const SolarTerms = () => {
  const sectionRef = useRef<HTMLDivElement>(null);
  const titleRef = useRef<HTMLDivElement>(null);
  const wheelRef = useRef<HTMLDivElement>(null);
  const [rotation, setRotation] = useState(0);
  const [isDragging, setIsDragging] = useState(false);
  const [startAngle, setStartAngle] = useState(0);
  const [selectedTerm, setSelectedTerm] = useState(solarTerms[0]);

  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.fromTo(titleRef.current,
        { opacity: 0, y: 50 },
        {
          opacity: 1,
          y: 0,
          duration: 1,
          ease: 'power3.out',
          scrollTrigger: {
            trigger: titleRef.current,
            start: 'top 80%',
            toggleActions: 'play none none reverse'
          }
        }
      );

      gsap.fromTo(wheelRef.current,
        { opacity: 0, scale: 0.8 },
        {
          opacity: 1,
          scale: 1,
          duration: 1,
          ease: 'power2.out',
          scrollTrigger: {
            trigger: wheelRef.current,
            start: 'top 80%',
            toggleActions: 'play none none reverse'
          }
        }
      );
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  // Auto rotation
  useEffect(() => {
    if (!isDragging) {
      const interval = setInterval(() => {
        setRotation(prev => prev + 0.1);
      }, 50);
      return () => clearInterval(interval);
    }
  }, [isDragging]);

  const handleMouseDown = (e: React.MouseEvent) => {
    setIsDragging(true);
    const rect = wheelRef.current?.getBoundingClientRect();
    if (rect) {
      const centerX = rect.left + rect.width / 2;
      const centerY = rect.top + rect.height / 2;
      setStartAngle(Math.atan2(e.clientY - centerY, e.clientX - centerX) * 180 / Math.PI - rotation);
    }
  };

  const handleMouseMove = (e: React.MouseEvent) => {
    if (isDragging && wheelRef.current) {
      const rect = wheelRef.current.getBoundingClientRect();
      const centerX = rect.left + rect.width / 2;
      const centerY = rect.top + rect.height / 2;
      const angle = Math.atan2(e.clientY - centerY, e.clientX - centerX) * 180 / Math.PI;
      setRotation(angle - startAngle);
    }
  };

  const handleMouseUp = () => {
    setIsDragging(false);
  };

  const handleTermClick = (term: typeof solarTerms[0], index: number) => {
    setSelectedTerm(term);
    const targetRotation = -index * (360 / 24) + 90;
    setRotation(targetRotation);
  };

  return (
    <div className="relative min-h-screen bg-[#F5F0E8]">
      {/* Navigation */}
      <Navigation />

      {/* Main Content */}
      <section
        ref={sectionRef}
        className="relative py-24 md:py-32 overflow-hidden"
        style={{ background: 'linear-gradient(180deg, #EDE8E0 0%, #F5F0E8 100%)' }}
      >
        <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          {/* Section Title */}
          <div ref={titleRef} className="text-center mb-16">
            <h2 className="font-calligraphy text-5xl md:text-6xl text-gray-800 mb-4">
              24节气
            </h2>
            <p className="text-gray-500 text-lg tracking-widest">
              自然之环，四季轮回
            </p>
            <div className="mt-6 flex justify-center">
              <div className="w-24 h-0.5 bg-gradient-to-r from-transparent via-gray-400 to-transparent" />
            </div>
          </div>

          <div className="grid lg:grid-cols-2 gap-12 items-center">
            {/* Circular Wheel */}
            <div
              ref={wheelRef}
              className="relative mx-auto cursor-grab active:cursor-grabbing"
              style={{ width: '400px', height: '400px' }}
              onMouseDown={handleMouseDown}
              onMouseMove={handleMouseMove}
              onMouseUp={handleMouseUp}
              onMouseLeave={handleMouseUp}
            >
              {/* Outer ring */}
              <div
                className="absolute inset-0 rounded-full border-2 border-gray-300"
                style={{
                  background: 'conic-gradient(from 0deg, #7CB342 0deg 60deg, #FFB300 60deg 120deg, #E64A19 120deg 210deg, #5E7A8B 210deg 300deg, #7CB342 300deg 360deg)',
                  opacity: 0.1
                }}
              />

              {/* Rotating container */}
              <div
                className="absolute inset-4"
                style={{
                  transform: `rotate(${rotation}deg)`,
                  transition: isDragging ? 'none' : 'transform 0.5s ease-out'
                }}
              >
                {solarTerms.map((term, index) => {
                  const angle = (index * 360) / 24;
                  const radius = 150;
                  const x = Math.cos((angle - 90) * Math.PI / 180) * radius;
                  const y = Math.sin((angle - 90) * Math.PI / 180) * radius;

                  return (
                    <button
                      key={term.name}
                      onClick={() => handleTermClick(term, index)}
                      className="absolute w-12 h-12 -translate-x-1/2 -translate-y-1/2 rounded-full flex items-center justify-center text-xs font-medium transition-all duration-300 hover:scale-125"
                      style={{
                        left: `calc(50% + ${x}px)`,
                        top: `calc(50% + ${y}px)`,
                        backgroundColor: seasonColors[term.season],
                        color: 'white',
                        boxShadow: selectedTerm.name === term.name ? '0 0 20px rgba(0,0,0,0.3)' : 'none',
                        transform: selectedTerm.name === term.name ? 'translate(-50%, -50%) scale(1.3)' : 'translate(-50%, -50%)'
                      }}
                    >
                      {term.name}
                    </button>
                  );
                })}
              </div>

              {/* Center */}
              <div className="absolute inset-0 flex items-center justify-center pointer-events-none">
                <div className="w-24 h-24 rounded-full bg-white shadow-lg flex items-center justify-center">
                  <span className="font-calligraphy text-2xl text-gray-800">
                    {selectedTerm.season}
                  </span>
                </div>
              </div>
            </div>

            {/* Info Panel */}
            <div className="bg-white/80 backdrop-blur-sm rounded-lg p-8 shadow-lg">
              <div className="flex items-center gap-4 mb-6">
                <div
                  className="w-16 h-16 rounded-full flex items-center justify-center text-white text-2xl font-calligraphy"
                  style={{ backgroundColor: seasonColors[selectedTerm.season] }}
                >
                  {selectedTerm.name.charAt(0)}
                </div>
                <div>
                  <h3 className="font-calligraphy text-3xl text-gray-800">
                    {selectedTerm.name}
                  </h3>
                  <p className="text-gray-500">
                    {selectedTerm.meaning}
                  </p>
                </div>
              </div>

              <div className="space-y-6">
                <div>
                  <h4 className="text-sm font-medium text-gray-400 uppercase tracking-wider mb-2">
                    节气含义
                  </h4>
                  <p className="text-gray-700 leading-relaxed">
                    {selectedTerm.meaning}，是{selectedTerm.season}季的重要节气。
                  </p>
                </div>

                <div>
                  <h4 className="text-sm font-medium text-gray-400 uppercase tracking-wider mb-2">
                    围棋智慧
                  </h4>
                  <p className="text-gray-700 leading-relaxed italic">
                    "{selectedTerm.goWisdom}"
                  </p>
                </div>

                <div className="pt-4 border-t border-gray-200">
                  <p className="text-sm text-gray-500">
                    拖动圆盘或点击节气名称，探索24节气与围棋的深层关联。
                  </p>
                </div>
              </div>
            </div>
          </div>

          {/* Season indicators */}
          <div className="mt-12 flex justify-center gap-8">
            {Object.entries(seasonColors).map(([season, color]) => (
              <div key={season} className="flex items-center gap-2">
                <div
                  className="w-4 h-4 rounded-full"
                  style={{ backgroundColor: color }}
                />
                <span className="text-gray-600 text-sm">{season}季</span>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Global paper texture overlay */}
      <div
        className="fixed inset-0 pointer-events-none z-50 opacity-[0.02]"
        style={{
          backgroundImage: `url("data:image/svg+xml,%3Csvg viewBox='0 0 200 200' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='noiseFilter'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.9' numOctaves='4' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23noiseFilter)'/%3E%3C/svg%3E")`
        }}
      />
    </div>
  );
};

export default SolarTerms;
