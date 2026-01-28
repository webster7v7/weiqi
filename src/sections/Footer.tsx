import { useState } from 'react';
import { Send, MapPin, Mail, Phone } from 'lucide-react';

const Footer = () => {
  const [formData, setFormData] = useState({ name: '', email: '', message: '' });
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);
    
    // Simulate form submission
    setTimeout(() => {
      setIsSubmitting(false);
      setSubmitted(true);
      setFormData({ name: '', email: '', message: '' });
      
      setTimeout(() => setSubmitted(false), 3000);
    }, 1000);
  };

  return (
    <footer className="relative py-16 md:py-24 overflow-hidden" style={{ background: '#2D2D2D' }}>
      {/* Subtle pattern */}
      <div 
        className="absolute inset-0 opacity-5"
        style={{
          backgroundImage: `url("data:image/svg+xml,%3Csvg width='60' height='60' viewBox='0 0 60 60' xmlns='http://www.w3.org/2000/svg'%3E%3Cg fill='none' fill-rule='evenodd'%3E%3Cg fill='%23ffffff' fill-opacity='1'%3E%3Cpath d='M36 34v-4h-2v4h-4v2h4v4h2v-4h4v-2h-4zm0-30V0h-2v4h-4v2h4v4h2V6h4V4h-4zM6 34v-4H4v4H0v2h4v4h2v-4h4v-2H6zM6 4V0H4v4H0v2h4v4h2V6h4V4H6z'/%3E%3C/g%3E%3C/g%3E%3C/svg%3E")`
        }}
      />

      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid lg:grid-cols-2 gap-16">
          {/* Contact Info */}
          <div>
            <h2 className="font-calligraphy text-4xl md:text-5xl text-white mb-6">
              手谈之约
            </h2>
            <p className="text-gray-400 leading-relaxed mb-8">
              围棋是跨越时空的对话，是心灵与智慧的交流。
              无论您是初学者还是资深棋手，都欢迎与我们联系，
              共同探讨围棋的无穷魅力。
            </p>

            <div className="space-y-4">
              <div className="flex items-center gap-4 text-gray-400">
                <div className="w-10 h-10 rounded-full bg-white/10 flex items-center justify-center">
                  <MapPin className="w-5 h-5" />
                </div>
                <span>中国 · 杭州 · 西湖区</span>
              </div>
              <div className="flex items-center gap-4 text-gray-400">
                <div className="w-10 h-10 rounded-full bg-white/10 flex items-center justify-center">
                  <Mail className="w-5 h-5" />
                </div>
                <span>contact@weiqi-culture.com</span>
              </div>
              <div className="flex items-center gap-4 text-gray-400">
                <div className="w-10 h-10 rounded-full bg-white/10 flex items-center justify-center">
                  <Phone className="w-5 h-5" />
                </div>
                <span>+86 571 8888 8888</span>
              </div>
            </div>

            {/* Decorative stones */}
            <div className="mt-12 flex gap-4">
              <div className="w-8 h-8 black-stone rounded-full stone-3d" />
              <div className="w-6 h-6 white-stone rounded-full stone-3d" />
              <div className="w-10 h-10 black-stone rounded-full stone-3d" />
              <div className="w-7 h-7 white-stone rounded-full stone-3d" />
            </div>
          </div>

          {/* Contact Form */}
          <div className="bg-white/5 backdrop-blur-sm rounded-lg p-8">
            <h3 className="font-calligraphy text-2xl text-white mb-6">
              落子留名
            </h3>

            <form onSubmit={handleSubmit} className="space-y-4">
              <div>
                <input
                  type="text"
                  placeholder="您的姓名"
                  value={formData.name}
                  onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                  className="w-full px-4 py-3 bg-white/10 border border-white/20 rounded-lg text-white placeholder-gray-500 focus:outline-none focus:border-white/40 transition-colors"
                  required
                />
              </div>
              <div>
                <input
                  type="email"
                  placeholder="电子邮箱"
                  value={formData.email}
                  onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                  className="w-full px-4 py-3 bg-white/10 border border-white/20 rounded-lg text-white placeholder-gray-500 focus:outline-none focus:border-white/40 transition-colors"
                  required
                />
              </div>
              <div>
                <textarea
                  placeholder="留言内容"
                  value={formData.message}
                  onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                  rows={4}
                  className="w-full px-4 py-3 bg-white/10 border border-white/20 rounded-lg text-white placeholder-gray-500 focus:outline-none focus:border-white/40 transition-colors resize-none"
                  required
                />
              </div>

              <button
                type="submit"
                disabled={isSubmitting}
                className="w-full py-3 bg-gradient-to-r from-gray-700 to-gray-600 hover:from-gray-600 hover:to-gray-500 text-white rounded-lg font-medium transition-all duration-300 flex items-center justify-center gap-2 disabled:opacity-50"
              >
                {isSubmitting ? (
                  <span>发送中...</span>
                ) : submitted ? (
                  <span>发送成功！</span>
                ) : (
                  <>
                    <span>发送留言</span>
                    <Send className="w-4 h-4" />
                  </>
                )}
              </button>
            </form>
          </div>
        </div>

        {/* Bottom bar */}
        <div className="mt-16 pt-8 border-t border-white/10 flex flex-col md:flex-row justify-between items-center gap-4">
          <div className="text-gray-500 text-sm">
            <span className="font-calligraphy text-lg text-gray-400 mr-2">围棋</span>
            <span>传承千年智慧</span>
          </div>
          
          <div className="flex gap-6 text-gray-500 text-sm">
            <span>围棋规则</span>
            <span>·</span>
            <span>文人墨客</span>
            <span>·</span>
            <span>三教文化</span>
            <span>·</span>
            <span>24节气</span>
          </div>

          <div className="text-gray-600 text-xs">
            © 2024 围棋文化. All rights reserved.
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
