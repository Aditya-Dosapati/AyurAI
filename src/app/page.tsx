import Link from "next/link";
import { ArrowRight, Leaf, Activity, Wind, Flame, Mountain } from "lucide-react";

export default function Home() {
  return (
    <div className="flex flex-col min-h-screen">
      {/* Navbar */}
      <header className="fixed w-full z-50 bg-white/80 backdrop-blur-md border-b border-ayurveda-earth/10">
        <div className="container mx-auto px-4 h-16 flex items-center justify-between">
          <div className="flex items-center gap-2">
            <Leaf className="w-6 h-6 text-ayurveda-earth" />
            <span className="font-serif text-xl font-bold text-ayurveda-earth">AyurAI</span>
          </div>
          <nav className="hidden md:flex items-center gap-8">
            <Link href="#features" className="text-sm font-medium hover:text-ayurveda-earth transition-colors">
              How it Works
            </Link>
            <Link href="#about" className="text-sm font-medium hover:text-ayurveda-earth transition-colors">
              About Ayurveda
            </Link>
          </nav>
          <Link
            href="/assessment"
            className="bg-ayurveda-earth text-white px-5 py-2 rounded-full text-sm font-medium hover:bg-ayurveda-earth/90 transition-colors flex items-center gap-2"
          >
            Start Assessment <ArrowRight className="w-4 h-4" />
          </Link>
        </div>
      </header>

      {/* Hero Section */}
      <main className="flex-1 pt-16">
        <section className="relative px-4 py-20 md:py-32 overflow-hidden">
          <div className="absolute inset-0 z-0">
            <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[1000px] h-[600px] bg-gradient-to-tr from-ayurveda-earth/20 via-ayurveda-saffron/10 to-transparent rounded-full blur-3xl opacity-50" />
            <div className="absolute bottom-0 right-0 w-[800px] h-[600px] bg-gradient-to-bl from-ayurveda-vata/20 via-ayurveda-pitta/10 to-transparent rounded-full blur-3xl opacity-50" />
          </div>

          <div className="container mx-auto relative z-10 text-center max-w-4xl">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-ayurveda-earth/10 text-ayurveda-earth text-sm font-medium mb-6">
              <span className="relative flex h-2 w-2">
                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-ayurveda-earth opacity-75"></span>
                <span className="relative inline-flex rounded-full h-2 w-2 bg-ayurveda-earth"></span>
              </span>
              AI-Powered Health Analysis
            </div>
            <h1 className="text-5xl md:text-7xl font-serif font-bold text-ayurveda-earth mb-6 leading-tight">
              Discover Your <span className="text-transparent bg-clip-text bg-gradient-to-r from-ayurveda-earth to-ayurveda-saffron">Dosha Balance</span>
            </h1>
            <p className="text-xl text-ayurveda-brown/80 mb-10 max-w-2xl mx-auto leading-relaxed">
              Unlock personalized wellness insights based on ancient Ayurvedic wisdom and modern AI technology. Understand your body&apos;s unique constitution.
            </p>
            <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
              <Link
                href="/assessment"
                className="w-full sm:w-auto px-8 py-4 bg-ayurveda-earth text-white rounded-full font-medium text-lg hover:bg-ayurveda-earth/90 transition-all shadow-lg shadow-ayurveda-earth/20 flex items-center justify-center gap-2"
              >
                Take Free Assessment <ArrowRight className="w-5 h-5" />
              </Link>
              <Link
                href="#learn-more"
                className="w-full sm:w-auto px-8 py-4 bg-white border border-ayurveda-earth/20 text-ayurveda-earth rounded-full font-medium text-lg hover:bg-ayurveda-beige transition-all flex items-center justify-center"
              >
                Learn More
              </Link>
            </div>
          </div>
        </section>

        {/* Features Grid */}
        <section id="features" className="py-20 bg-white/50">
          <div className="container mx-auto px-4">
            <div className="text-center mb-16">
              <h2 className="text-3xl md:text-4xl font-serif font-bold text-ayurveda-earth mb-4">
                Holistic Health Analysis
              </h2>
              <p className="text-ayurveda-brown/70 max-w-xl mx-auto">
                We analyze your physical traits, lifestyle habits, and mental patterns to determine your unique Ayurvedic profile.
              </p>
            </div>

            <div className="grid md:grid-cols-3 gap-8">
              {[
                {
                  icon: Wind,
                  title: "Vata (Air & Space)",
                  desc: "Creative, energetic, and quick. Learn how to balance your dynamic nature.",
                  color: "text-ayurveda-vata",
                  bg: "bg-ayurveda-vata/10"
                },
                {
                  icon: Flame,
                  title: "Pitta (Fire & Water)",
                  desc: "Intelligent, focused, and ambitious. Discover ways to cool your inner fire.",
                  color: "text-ayurveda-pitta",
                  bg: "bg-ayurveda-pitta/10"
                },
                {
                  icon: Mountain,
                  title: "Kapha (Earth & Water)",
                  desc: "Calm, grounded, and loyal. Find motivation to energize your stability.",
                  color: "text-ayurveda-kapha",
                  bg: "bg-ayurveda-kapha/10"
                }
              ].map((feature, i) => (
                <div key={i} className="group p-8 rounded-2xl bg-white border border-ayurveda-earth/5 shadow-xl shadow-gray-100 hover:shadow-2xl hover:shadow-ayurveda-earth/10 transition-all duration-300">
                  <div className={`w-14 h-14 rounded-xl ${feature.bg} ${feature.color} flex items-center justify-center mb-6 group-hover:scale-110 transition-transform`}>
                    <feature.icon className="w-7 h-7" />
                  </div>
                  <h3 className="text-xl font-bold mb-3 font-serif">{feature.title}</h3>
                  <p className="text-ayurveda-brown/70 leading-relaxed">
                    {feature.desc}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* How It Works */}
        <section className="py-20">
          <div className="container mx-auto px-4">
            <div className="flex flex-col md:flex-row items-center gap-12">
              <div className="flex-1 space-y-8">
                <h2 className="text-3xl md:text-4xl font-serif font-bold text-ayurveda-earth">
                  Your Journey to Wellness
                </h2>
                <div className="space-y-6">
                  {[
                    { title: "Complete the Assessment", desc: "Answer simple questions about your daily habits and body type." },
                    { title: "Get Your Dosha Profile", desc: "Instantly reveal your dominant constitution (Prakriti)." },
                    { title: "Receive Personal Plan", desc: "Get diet, lifestyle, and yoga recommendations tailored to you." }
                  ].map((step, i) => (
                    <div key={i} className="flex gap-4">
                      <div className="flex-shrink-0 w-10 h-10 rounded-full bg-ayurveda-earth text-white flex items-center justify-center font-bold font-serif">
                        {i + 1}
                      </div>
                      <div>
                        <h3 className="text-lg font-bold mb-1">{step.title}</h3>
                        <p className="text-ayurveda-brown/70">{step.desc}</p>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
              <div className="flex-1 relative">
                <div className="aspect-square rounded-3xl overflow-hidden bg-ayurveda-beige relative shadow-2xl">
                  {/* Decorative Elements replacing image for now */}
                  <div className="absolute inset-0 flex items-center justify-center">
                    <div className="text-center p-8">
                      <Activity className="w-16 h-16 text-ayurveda-earth mx-auto mb-4 opacity-50" />
                      <p className="text-ayurveda-brown font-serif italic text-lg">
                        &quot;When diet is wrong, medicine is of no use. When diet is correct, medicine is of no need.&quot;
                      </p>
                      <p className="mt-2 text-sm text-ayurveda-saffron font-bold uppercase tracking-widest">
                        - Ayurvedic Proverb
                      </p>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>
      </main>

      <footer className="bg-ayurveda-earth text-white py-12">
        <div className="container mx-auto px-4 text-center">
          <div className="flex items-center justify-center gap-2 mb-6">
            <Leaf className="w-6 h-6" />
            <span className="font-serif text-2xl font-bold">AyurAI</span>
          </div>
          <p className="opacity-80 mb-8 max-w-md mx-auto">
            Combining ancient wisdom with modern technology to help you live a balanced life.
          </p>
          <div className="text-sm opacity-60">
            © {new Date().getFullYear()} AyurAI Wellness. All rights reserved.
          </div>
        </div>
      </footer>
    </div>
  );
}
