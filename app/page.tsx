export default function Home() {
  return (
    <main className="relative overflow-x-hidden">
      {/* Backdrop gradient */}
      <div className="absolute inset-0 -z-10 animate-gradient opacity-40"
           style={{ background: "linear-gradient(135deg, #0b1220, #1f1140, #0b1220)", filter: "blur(80px)" }} />

      {/* Hero */}
      <section className="section-reveal visible min-h-[70vh] flex flex-col items-center justify-center text-center px-6">
        <h1 className="text-4xl sm:text-6xl md:text-7xl font-extrabold gradient-text glow-text leading-tight max-w-5xl">
          AI Agent Developer & Automation Specialist
        </h1>
        <p className="mt-6 text-2xl text-foreground/80 font-semibold">Makdad Sahmi Ziean</p>

        <div className="mt-8 flex flex-wrap items-center justify-center gap-3">
          <span className="px-5 py-3 rounded-2xl glow-amber bg-secondary text-secondary-foreground border border-border">AI Automation</span>
          <span className="px-5 py-3 rounded-2xl glow-amber bg-secondary text-secondary-foreground border border-border">AI Consultant</span>
          <span className="px-5 py-3 rounded-2xl glow-amber bg-secondary text-secondary-foreground border border-border">Python Beginner</span>
        </div>

        <div className="mt-8 flex items-center justify-center gap-4">
          <a className="btn-glow glow-amber rounded-md px-5 py-3 bg-primary text-primary-foreground animate-fade-in-up flex items-center gap-2"
             href="#contact">
            <span>Get In Touch</span>
          </a>
          <a className="btn-glow glow-cyan rounded-md px-5 py-3 bg-secondary text-secondary-foreground animate-fade-in-up flex items-center gap-2"
             href="#projects">
            <span>View Projects</span>
          </a>
        </div>
      </section>

      {/* Expertise */}
      <section id="expertise" className="section-reveal visible px-6 py-16 max-w-6xl mx-auto">
        <h2 className="text-3xl sm:text-5xl font-bold gradient-text glow-text text-center mb-4">Expertise & Innovation</h2>
        <p className="text-center text-muted-foreground max-w-3xl mx-auto mb-10">Specializing in AI automation, consulting, and Python development</p>
        <div className="grid md:grid-cols-3 gap-6">
          {["AI Automation","AI Consultant","Python Beginner"].map((title, idx) => (
            <div key={idx} className="card-hover rounded-xl border border-border bg-card p-8 shadow-xl">
              <div className="w-14 h-14 rounded-full bg-primary/10 grid place-items-center mb-4 glow-effect">
                <span className="text-primary text-2xl">{idx===0?"🧠":idx===1?"⚙️":"</>"}</span>
              </div>
              <h3 className="text-xl font-semibold mb-2">{title}</h3>
              <p className="text-muted-foreground">
                {idx===0 && "Building intelligent automation systems"}
                {idx===1 && "Strategic AI implementation guidance"}
                {idx===2 && "Learning Python programming fundamentals"}
              </p>
            </div>
          ))}
        </div>
      </section>

      {/* Projects */}
      <section id="projects" className="section-reveal visible px-6 py-16 max-w-6xl mx-auto">
        <h2 className="text-3xl sm:text-5xl font-bold gradient-text glow-text text-center mb-4">Featured Projects</h2>
        <p className="text-center text-muted-foreground max-w-3xl mx-auto mb-10">Innovative AI solutions and automation projects</p>
        <div className="grid md:grid-cols-3 gap-6">
          {[
            {badge:"Featured Project",title:"AI Automation Dashboard",tags:["Python","AI Agents","Automation"]},
            {badge:"Innovation Award",title:"Smart Consultation Platform",tags:["AI Consulting","Analytics","Strategy"]},
            {badge:"Learning Project",title:"Python Learner",tags:["Python","Education","AI Tutoring"]},
          ].map((p, idx) => (
            <article key={idx} className="card-hover rounded-xl border border-border bg-card p-8 shadow-xl">
              <span className="inline-block text-xs tracking-wide px-3 py-1 rounded-full bg-amber-500/20 text-amber-300 border border-amber-500/30 mb-4">{p.badge}</span>
              <h3 className="text-2xl font-bold mb-3">{p.title}</h3>
              <p className="text-muted-foreground mb-4">Brief project description goes here.</p>
              <div className="flex flex-wrap gap-2 mb-4">
                {p.tags.map((t) => (
                  <span key={t} className="text-xs px-3 py-1 rounded-full border border-border bg-muted/40">{t}</span>
                ))}
              </div>
              <a className="text-cyan-300 hover:underline" href="#">Learn More ↗</a>
            </article>
          ))}
        </div>
      </section>

      {/* Academic */}
      <section id="academic" className="section-reveal visible px-6 py-16 max-w-6xl mx-auto">
        <h2 className="text-3xl sm:text-5xl font-bold gradient-text glow-text text-center mb-8">Academic Foundation</h2>
        <div className="rounded-2xl border border-border bg-card p-10 shadow-xl text-center">
          <div className="text-5xl mb-4">🧠</div>
          <h3 className="text-2xl font-semibold mb-2">Biotechnology & Genetic Engineering</h3>
          <p className="text-amber-300 mb-1">Sylhet Agricultural University</p>
          <p className="text-muted-foreground mb-6">Sylhet, Bangladesh</p>
          <p className="text-muted-foreground max-w-3xl mx-auto">Specialized in biotechnology with a focus on integrating AI automation and consulting into research and innovation.</p>
        </div>
      </section>

      {/* CTA */}
      <section id="cta" className="section-reveal visible px-6 py-20 max-w-5xl mx-auto text-center">
        <h2 className="text-3xl sm:text-5xl font-bold gradient-text glow-text mb-4">Let&apos;s Innovate Together</h2>
        <p className="text-muted-foreground mb-8">Ready to transform your ideas with AI automation and consulting?</p>
        <div className="flex items-center justify-center gap-4">
          <a className="btn-glow glow-amber rounded-md px-5 py-3 bg-primary text-primary-foreground" href="mailto:msziean1853@gmail.com">Start a Conversation</a>
          <a className="btn-glow glow-cyan rounded-md px-5 py-3 bg-secondary text-secondary-foreground" href="#">View GitHub</a>
        </div>
      </section>

      {/* Contact */}
      <section id="contact" className="section-reveal visible px-6 pb-24 max-w-3xl mx-auto text-center">
        <h2 className="text-3xl sm:text-4xl font-bold gradient-text glow-text mb-4">Contact</h2>
        <p className="text-muted-foreground mb-6">Feel free to reach out via email.</p>
        <a className="btn-glow glow-cyan inline-block rounded-md px-6 py-3 bg-secondary text-secondary-foreground border border-border" href="mailto:msziean1853@gmail.com">
          msziean1853@gmail.com
        </a>
      </section>
    </main>
  );
}
