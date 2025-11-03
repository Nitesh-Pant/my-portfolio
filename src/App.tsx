import { useEffect, useState } from "react";

const sampleProjects = [
  {
    id: 1,
    title: "Banking Loan Platform",
    description:
      "End-to-end loan management system for banks. Includes loan application, approval flow, and secure API integration.",
    tech: ["React", "Node.js", "Postman", "Sails"],
    link: "",
    img: "https://www.iibsonline.com/public/case_study/759.jpg",
  },
  {
    id: 2,
    title: "Social Media Application",
    description:
      "Full-stack sports-focused social media app for a US client, with real-time chat, notifications, post feeds and admin controls.",
    tech: ["React", "Loopback", "MySQL", "Socket.io"],
    link: "https://www.spin.media/",
    img: "https://www.spin.media/_next/image?url=%2Fimg%2Fphone.png&w=3840&q=75",
  },
  {
    id: 3,
    title: "Job Board Platform",
    description:
      "Responsive job portal for a France-based client with search, filters, and a modern admin dashboard UI.",
    tech: ["React", "Redux", "TailwindCSS", "Material UI"],
    link: "https://spotwork.co/",
    img: "http://spotwork.co/wp-content/uploads/2025/01/Spotowkrlogoimage.png",
  },
];

export default function Portfolio() {
  const [dark, setDark] = useState(() => {
    try {
      return localStorage.getItem("theme") === "dark";
    } catch (e) {
      return false;
    }
  });

  useEffect(() => {
    try {
      localStorage.setItem("theme", dark ? "dark" : "light");
    } catch (e) { }
  }, [dark]);

  const projects = sampleProjects;

  return (
    <div className={dark ? "min-h-screen bg-gray-900 text-gray-100" : "min-h-screen bg-white text-gray-900"}>
      <header className="max-w-6xl mx-auto px-6 py-6 flex items-center justify-between">
        <div className="flex items-center gap-3">
          <div className="w-12 h-12 rounded-full bg-gradient-to-br from-indigo-500 via-pink-500 to-yellow-400 flex items-center justify-center font-bold text-white">NP</div>
          <div>
            <div className="font-semibold">NITESH PANT</div>
            <div className="text-sm text-gray-500">Senior Software Engineer • React • Node • Full‑stack</div>
          </div>
        </div>
        <div className="flex items-center gap-4">
          <a className="hidden md:inline-block px-4 py-2 border rounded-md text-sm" href="#projects">Projects</a>
          <a className="hidden md:inline-block px-4 py-2 border rounded-md text-sm" href="#contact">Contact</a>
          <button
            onClick={() => setDark((s) => !s)}
            className="px-3 py-2 rounded-md border text-sm"
            aria-label="Toggle theme"
          >
            {dark ? "Light" : "Dark"}
          </button>
        </div>
      </header>

      <main className="max-w-6xl mx-auto px-6 pb-24">
        {/* HERO */}
        <section className="grid md:grid-cols-2 gap-8 items-center py-12">
          <div>
            <h1 className="text-4xl md:text-5xl font-extrabold leading-tight">
              Hi, I’m <span className="bg-clip-text text-transparent bg-gradient-to-r from-indigo-500 to-pink-500">NITESH</span> — I builds scalable, user‑friendly applications.
            </h1>
            <p className="mt-6 text-lg text-gray-500">
              I’m a product‑focused full‑stack developer with experience in building banking systems, social media platforms, job boards, and interactive dashboards. I care about performance, accessibility, and clean, maintainable code.
            </p>
            <div className="mt-6 flex gap-3">
              <a href="#projects" className="px-5 py-3 rounded-md border font-medium">See projects</a>
              <a href="#contact" className="px-5 py-3 rounded-md bg-indigo-600 text-white font-medium">Hire / Contact</a>
            </div>
            <div className="mt-8 flex gap-4 text-sm text-gray-500">
              <div>📧 <a className="underline" href="mailto:you@example.com">pantnitesh17@gmail.com</a></div>
              <div>📍 Bangalore, India</div>
              <div>🔗 <a className="underline" href="https://www.linkedin.com/in/nitesh-pant-52463411b/">Resume</a></div>
            </div>
          </div>

          <div className="flex items-center justify-center">
            <img
              alt="portrait"
              src="/profile.png"
              className="w-80 h-80 object-cover rounded-full shadow-2xl"
            />
          </div>



        </section>

        {/* SKILLS */}
        <section id="skills" className="py-8">
          <h2 className="text-2xl font-semibold">Skills</h2>
          <p className="mt-2 text-gray-500">Technologies and tools I use frequently.</p>
          <div className="mt-4 flex flex-wrap gap-3">
            {[
              "HTML",
              "CSS",
              "Javascript",
              "Typesript",
              "Node.js",
              "React",
              "Tailwind CSS",
              "MySQL",
              "MongoDB",
              "Redis",
              "AWS",
              "Docker",
            ].map((s) => (
              <div key={s} className="px-3 py-1.5 border rounded-full text-sm">{s}</div>
            ))}
          </div>
        </section>

        {/* PROJECTS */}
        <section id="projects" className="py-12">
          <div className="flex items-baseline justify-between">
            <div>
              <h2 className="text-2xl font-semibold">Selected projects</h2>
              <p className="mt-2 text-gray-500">A few highlights — click to view live or source.</p>
            </div>
            <div className="text-sm text-gray-500">Showing {projects.length} projects</div>
          </div>

          <div className="mt-6 grid md:grid-cols-3 gap-6">
            {projects.map((p) => (
              <article key={p.id} className="group border rounded-xl overflow-hidden shadow-sm hover:shadow-lg transition">
                <a href={p.link} target="_blank" rel="noreferrer">
                  <div className="h-40 bg-gray-100 overflow-hidden">
                    <img src={p.img} alt={p.title} className="w-full h-full object-cover transform group-hover:scale-105 transition" />
                  </div>
                </a>
                <div className="p-4">
                  <h3 className="font-semibold">{p.title}</h3>
                  <p className="mt-2 text-sm text-gray-500">{p.description}</p>
                  <div className="mt-3 flex flex-wrap gap-2">
                    {p.tech.map((t) => (
                      <span key={t} className="text-xs px-2 py-1 border rounded">{t}</span>
                    ))}
                  </div>
                  <div className="mt-4 flex items-center justify-between">
                    {p.link && <a href={p.link} className="text-sm font-medium underline" target="_blank" rel="noreferrer">View</a>}
                    <a href="#contact" className="text-sm">Discuss</a>
                  </div>
                </div>
              </article>
            ))}
          </div>
        </section>

        {/* EXPERIENCE / ABOUT */}
        <section id="about" className="py-12">
          <div className="grid md:grid-cols-2 gap-8">
            <div>
              <h2 className="text-2xl font-semibold">About me</h2>
              <p className="mt-4 text-gray-500">I’m a full‑stack developer who enjoys solving complex problems and turning ideas into reliable products. My work spans from building robust banking platforms to creating dynamic social media and job‑board solutions.
              </p>
              <ul className="mt-4 space-y-2 text-sm text-gray-500">
                <li>• Built secure financial applications for banking clients</li>
                <li>• Performed load testing across APIs and produced automated reports</li>
                <li>• Designed scalable backend systems and REST APIs</li>
              </ul>
            </div>
            <div>
              <h3 className="text-lg font-medium">Open to</h3>
              <p className="mt-2 text-gray-500">Full-time opportunities or collaborations that involve complex product development, performance optimization, and clean UI design.</p>

              <h3 className="mt-6 text-lg font-medium">Tools I love</h3>
              <div className="mt-3 flex flex-wrap gap-2 text-sm text-gray-500">
                <div className="px-3 py-1 border rounded">Postman</div>
                <div className="px-3 py-1 border rounded">Docker</div>
                <div className="px-3 py-1 border rounded">Git</div>
              </div>
            </div>
          </div>
        </section>

        {/* CONTACT */}
        <section id="contact" className="py-12">
          <div className="max-w-2xl">
            <h2 className="text-2xl font-semibold">Contact</h2>
            <p className="mt-2 text-gray-500">Want to work together or ask about a project? Shoot an email or use the links below.</p>

            <div className="mt-6 grid md:grid-cols-2 gap-6">
              <div className="p-6 border rounded-lg">
                <h4 className="font-medium">Email</h4>
                <a className="mt-2 block text-indigo-600 underline" href="mailto:pantnitesh17@gmail.com">pantnitesh17@gmail.com</a>

                <h4 className="mt-6 font-medium">Location</h4>
                <p className="mt-2 text-sm text-gray-500">Bangalore, India</p>

                <h4 className="mt-6 font-medium">Social</h4>
                <div className="mt-2 flex gap-3 text-sm">
                  <a href="https://www.linkedin.com/in/nitesh-pant-52463411b/" target="_blank" className="underline">LinkedIn</a>
                  <a href="https://github.com/Nitesh-Pant" target="_blank" className="underline">GitHub</a>
                  <a href="https://www.instagram.com/i.nitesh_/" target="_blank" className="underline">Instagram</a>
                </div>
              </div>

              <form className="p-6 border rounded-lg flex flex-col gap-3" onSubmit={(e) => { e.preventDefault(); window.location.href = 'mailto:pantnitesh17@gmail.com?subject=Portfolio%20enquiry'; }}>
                <label className="text-sm">Your name</label>
                <input className="px-3 py-2 border rounded" placeholder="Jane Doe" />
                <label className="text-sm">Message</label>
                <textarea className="px-3 py-2 border rounded h-28" placeholder="Hi, I'd like to talk about..." />
                <button className="mt-2 px-4 py-2 rounded bg-indigo-600 text-white">Send email</button>
              </form>
            </div>
          </div>
        </section>

        <footer className="mt-20 py-8 border-t text-center text-sm text-gray-500">
          © {new Date().getFullYear()} NITESH PANT — Built with Vite + React + Tailwind. • <a href="https://www.linkedin.com/in/nitesh-pant-52463411b/" className="underline">Resume</a>
        </footer>
      </main>
    </div>
  );
}
