import Link from "next/link";

export default function Home() {
  return (
    <div className="flex flex-col gap-0">
      {/* Hero Section */}
      <section className="relative min-h-[90vh] flex flex-col items-center justify-center text-center px-4 overflow-hidden">
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,_var(--tw-gradient-stops))] from-green-900/20 via-black to-black -z-10" />
        <div className="max-w-4xl mx-auto space-y-8">
          <h1 className="text-5xl md:text-7xl lg:text-8xl font-bold tracking-tighter leading-[1.1]">
            The Community for <span className="text-transparent bg-clip-text bg-gradient-to-r from-green-400 to-emerald-600">Positive Impact</span> Leaders
          </h1>
          <p className="text-xl md:text-2xl text-gray-400 max-w-2xl mx-auto font-light">
            In the Creative Industries. Uniting leaders in marketing, advertising, design, art, and culture.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center pt-8">
            <Link 
              href="#manifesto" 
              className="px-8 py-4 bg-white text-black text-lg font-bold rounded-full hover:bg-gray-200 transition-all hover:scale-105"
            >
              Discover Changecrafters
            </Link>
            <Link 
              href="#contact" 
              className="px-8 py-4 border border-white/20 text-white text-lg font-bold rounded-full hover:bg-white/10 transition-all"
            >
              Join the Network
            </Link>
          </div>
        </div>
      </section>

      {/* Upcoming Meeting Banner */}
      <section className="bg-green-600 text-black py-4 overflow-hidden">
        <div className="container mx-auto px-6 flex flex-col md:flex-row items-center justify-between gap-4">
          <span className="font-bold text-lg tracking-tight uppercase">Upcoming Online Meeting</span>
          <span className="hidden md:block h-px w-24 bg-black/20"></span>
          <span className="font-medium">Join us for our next community gathering. Check your email for details.</span>
        </div>
      </section>

      {/* Manifesto Section */}
      <section id="manifesto" className="py-24 md:py-32 relative bg-zinc-950">
        <div className="container mx-auto px-6">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-start">
            <div className="sticky top-24">
              <h2 className="text-4xl md:text-6xl font-bold tracking-tighter mb-8">
                We are <br/>Changecrafters
              </h2>
              <div className="w-20 h-2 bg-green-500 mb-8"></div>
              <p className="text-xl text-gray-400 leading-relaxed">
                We don’t have all the answers, we don’t always get it right, and we don’t aim to be an unattainable benchmark.
              </p>
            </div>
            
            <div className="space-y-12 text-lg md:text-xl font-light leading-relaxed text-gray-300">
              <div className="p-8 border border-white/5 rounded-2xl bg-white/5 hover:bg-white/10 transition-colors">
                <p>
                  We’re here to experiment, make mistakes, learn, and build together. If you’re looking for a perfect ecosystem, we might not be for you.
                </p>
              </div>
              
              <div className="p-8 border border-white/5 rounded-2xl bg-white/5 hover:bg-white/10 transition-colors translate-x-0 md:translate-x-8">
                <p>
                  Nature isn't perfect, and neither are we. But if you believe that transformation is born from chaos, doubt, and imperfect collaboration, welcome to our space of constant reinvention.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Podcast/Insights Section */}
      <section id="insights" className="py-24 bg-black">
        <div className="container mx-auto px-6">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-5xl font-bold tracking-tighter mb-4">Insights & Podcast</h2>
            <p className="text-gray-400 max-w-2xl mx-auto">
              Creative leaders unpacking real-world dilemmas. Raw honesty, no easy answers.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {[1, 2, 3].map((item) => (
              <div key={item} className="group cursor-pointer">
                <div className="aspect-square bg-zinc-900 rounded-xl mb-4 overflow-hidden relative border border-white/10">
                  <div className="absolute inset-0 bg-gradient-to-tr from-green-900/40 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
                  <div className="absolute bottom-4 left-4 right-4">
                    <span className="inline-block px-2 py-1 bg-green-500 text-black text-xs font-bold rounded mb-2">EPISODE {item}</span>
                  </div>
                </div>
                <h3 className="text-xl font-bold group-hover:text-green-400 transition-colors">Unpacking Impact: The Dilemma of Growth</h3>
                <p className="text-gray-500 mt-2 text-sm">Coming Soon</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* About Section */}
      <section id="about" className="py-24 bg-zinc-900">
        <div className="container mx-auto px-6">
          <div className="max-w-4xl mx-auto">
            <h2 className="text-3xl md:text-5xl font-bold tracking-tighter mb-8">About this Initiative</h2>
            <div className="space-y-6 text-lg text-gray-300 leading-relaxed">
            <p>
              Igor Martins started this community while looking for other creative leaders working with social and environmental impact. 
              At first, it was a way to find clients and partners for his own creative studio, <span className="text-white font-semibold">UP Studio</span>, 
              but he soon realized there was a bigger purpose: to connect people using creativity to make a difference through their businesses, brands, and ideas.
            </p>
            
            <h3 className="text-2xl font-bold text-white mt-12 mb-6">Who is this for?</h3>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              {[
                "Marketing and Branding decision-makers",
                "Agency Founders and Directors",
                "Creative Studio Founders and Directors",
                "Solopreneurs"
              ].map((role, idx) => (
                <div key={idx} className="flex items-center gap-3 p-4 bg-black/20 rounded-lg border border-white/5">
                  <div className="w-2 h-2 rounded-full bg-green-500" />
                  <span>{role}</span>
                </div>
              ))}
            </div>
            
            <p className="mt-8 italic text-gray-500 border-l-2 border-green-500 pl-4">
              Each one depends on the others—like an ecosystem, this community thrives when everyone is connected and sharing resources.
            </p>
          </div>
          </div>
        </div>
      </section>

      {/* Contact Section */}
      <section id="contact" className="py-24 relative overflow-hidden">
        <div className="absolute inset-0 bg-green-900/10 -z-10" />
        <div className="container mx-auto px-6 max-w-2xl text-center">
          <h2 className="text-4xl md:text-6xl font-bold tracking-tighter mb-8">Get In Touch</h2>
          <p className="text-xl text-gray-300 mb-12">
            Our door is always open for genuine exchanges. Who in your network could benefit from being part of this new one?
          </p>
          
          <form className="space-y-4 text-left">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div className="space-y-2">
                <label className="text-sm font-medium text-gray-400">First Name</label>
                <input type="text" className="w-full bg-white/5 border border-white/10 rounded-lg p-3 text-white focus:outline-none focus:border-green-500 transition-colors" placeholder="Jane" />
              </div>
              <div className="space-y-2">
                <label className="text-sm font-medium text-gray-400">Last Name</label>
                <input type="text" className="w-full bg-white/5 border border-white/10 rounded-lg p-3 text-white focus:outline-none focus:border-green-500 transition-colors" placeholder="Doe" />
              </div>
            </div>
            <div className="space-y-2">
              <label className="text-sm font-medium text-gray-400">Email</label>
              <input type="email" className="w-full bg-white/5 border border-white/10 rounded-lg p-3 text-white focus:outline-none focus:border-green-500 transition-colors" placeholder="jane@example.com" />
            </div>
            <div className="space-y-2">
              <label className="text-sm font-medium text-gray-400">Message</label>
              <textarea rows={4} className="w-full bg-white/5 border border-white/10 rounded-lg p-3 text-white focus:outline-none focus:border-green-500 transition-colors" placeholder="How can we help?"></textarea>
            </div>
            <button type="submit" className="w-full py-4 bg-green-600 text-black font-bold rounded-lg hover:bg-green-500 transition-colors mt-4">
              Send Message
            </button>
          </form>
        </div>
      </section>
    </div>
  );
}
