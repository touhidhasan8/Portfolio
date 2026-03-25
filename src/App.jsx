import "./App.css";
// eslint-disable-next-line no-unused-vars
import { motion } from "framer-motion";
import { Link } from "react-scroll";
import { FaFacebook, FaInstagramSquare, FaLinkedin } from "react-icons/fa";
import { useState } from "react";
// import { nav } from "framer-motion/client";

const fadeUp = {
  initial: { opacity: 0, y: 40 },
  whileInView: { opacity: 1, y: 0 },
  viewport: { once: true },
  transition: { duration: 0.7 },
};

const skills = ["HTML5", "CSS3", "Tailwind CSS", "JavaScript", "React"];
const skillIcons = [
  "/html-5.png",
  "/css.png",
  "/Tailwind.png",
  "/js.png",
  "/physics.png",
];

const tools = [
  { name: "VS Code", icon: "/vs.png" },
  { name: "GitHub", icon: "/github.png" },
  { name: "DaisyUI", icon: "/daisyui.png" },
];

const App = () => {
  const [active, setActive] = useState("home");

  return (
    <div className="bg-[#0a0a0f] text-white font-sans overflow-x-hidden">
      {/* ───── Navbar ───── */}
      <motion.nav
        initial={{ y: -70, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ duration: 0.7 }}
        className="fixed top-0 left-0 w-full z-50 bg-[#0d0d17]/90 backdrop-blur-md border-b border-white/10"
      >
        <div className="max-w-6xl mx-auto flex justify-between items-center px-6 py-4">
          {/* Logo */}
          <div className=" flex items-center gap-2 font-bold  md:text-lg tracking-wide">
            <img
              src="/my picture.png"
              alt="Touhid"
              className="w-8 h-8 rounded-full object-cover border border-blue-400"
            />
            <span className="text-blue-400 hidden md:inline">Touhid</span>
            <span className="text-white hidden md:inline">Hasan</span>
          </div>

          {/* Links */}

          <ul className="flex gap-6 text-sm font-medium">
            {["home", "education", "skills", "projects", "contact"].map(
              (nav) => (
                <li key={nav}>
                  <Link
                    to={nav}
                    smooth={true}
                    duration={600}
                    onClick={() => setActive(nav)}
                    className={`capitalize cursor-pointer transition-colors duration-200 ${active === nav
                      ? "text-blue-400"
                      : "text-gray-400 hover:text-blue-400"
                      }`}
                  >
                    {nav}
                  </Link>
                </li>
              ),
            )}
          </ul>
        </div>
      </motion.nav>

      {/* ───── Hero ───── */}
      <section
        id="home"
        className="min-h-screen flex flex-col md:flex-row justify-center  items-center px-8 md:px-20 pt-24 gap-12"
      >
        {/* Text */}
        <motion.div
          initial={{ x: -80, opacity: 0 }}
          animate={{ x: 0, opacity: 1 }}
          transition={{ duration: 0.9 }}
          className="max-w-lg space-y-6 text-center md:text-left"
        >
          <p className="text-blue-400 text-sm font-semibold tracking-widest uppercase ">
            front-End Developer
          </p>
          <h1 className="text-4xl md:text-6xl font-extrabold leading-tight">
            Assalamualaikum,
            <br />
            I'm{" "}
            <span className="text-transparent bg-clip-text bg-linear-to-r from-blue-400 to-cyan-400">
              Touhid Hasan
            </span>
          </h1>
          <p className="text-gray-400 text-base md:text-lg leading-relaxed">
            A passionate web developer specializing in building modern and
            responsive user interfaces with React & Tailwind CSS.
            <span className="text-blue-400 font-medium">React</span> &{" "}
            <span className="text-cyan-400 font-medium">Tailwind CSS</span>.
          </p>
          <div className="flex gap-4 flex-wrap justify-center md:justify-start">
            <a
              href="/Update Cv my.pdf"
              target="_blank"
              rel="noopener noreferrer"
              className="bg-blue-500 hover:bg-blue-600 text-white px-7 py-3 rounded-lg font-semibold transition-all duration-200 shadow-lg shadow-blue-500/30 hover:shadow-blue-500/50"
            >
              Download CV
            </a>
            <a
              href="#contact"
              className="border border-blue-500 text-blue-400 hover:bg-blue-500 hover:text-white px-7 py-3 rounded-lg font-semibold transition-all duration-200"
            >
              Contact Me
            </a>
          </div>
        </motion.div>

        {/* Image */}
        <motion.div
          initial={{ x: 80, opacity: 0 }}
          animate={{ x: 0, opacity: 1 }}
          transition={{ duration: 0.9 }}
          className="relative flex justify-center"
        >
          {/* Animated Border */}
          <motion.div
            animate={{
              scale: [1, 1.04, 1],
              opacity: [0.6, 1, 0.6],
            }}
            transition={{
              duration: 2,
              repeat: Infinity,
              ease: "easeInOut",
            }}
            className="absolute w-full h-full rounded-full border-4 border-gray-400"
          />

          <img
            src="./image.jpg"
            alt="Touhid Hasan"
            className="relative rounded-full border-2 w-64 h-64 object-cover"
          />
        </motion.div>
      </section>

      {/* ───── Education ───── */}
      <motion.section id="education" {...fadeUp} className="py-5 px-8 md:px-16">
        <h2 className="text-3xl md:text-4xl font-bold text-center mb-12">
          Education
        </h2>
        <div className="max-w-5xl mx-auto grid grid-cols-1 md:grid-cols-2 gap-6 ">
          <div className=" px-5 py-5 rounded-2xl shadow-2xl space-y-2 border-2 bg-white/5  border-white/10 hover:border-blue-500/50  transition-transform duration-300 hover:scale-105">
            <h3 className="text-xl font-semibold text-blue-400">
              Secondary School Certificate (SSC)
            </h3>
            <p className="text-gray-300">Moria R.M.P High School</p>
            <p className="text-sm text-gray-400 mt-2">Group : Science</p>
            <p className="text-sm text-gray-400 mt-2">
              {" "}
              Passing-Year : 2016-2021
            </p>
          </div>

          <div className=" px-5 py-5 rounded-2xl shadow-2xl space-y-2 border-2 bg-white/5  border-white/10 hover:border-blue-500/50  transition-transform duration-300 hover:scale-105">
            <h3 className="text-xl font-semibold text-blue-400">
              Diploma in Computer Science & Technology
            </h3>
            <p className="text-gray-300">Sirajganj Polytechnic Institute</p>
            <p className="text-sm text-gray-400 mt-2">
              Group : Computer Science & Technology
            </p>
            <p className="text-sm text-gray-400 mt-2">Passing-Year : 2025</p>
          </div>

          <div className=" px-5 py-5 rounded-2xl shadow-2xl space-y-2 border-2 bg-white/5  border-white/10 hover:border-blue-500/50  transition-transform duration-300 hover:scale-105">
            <h3 className="text-xl font-semibold text-blue-400">
              3-Month MERN Front-End Course
            </h3>
            <p className="text-gray-300">Bd Calling Academy</p>
            <p className="text-sm text-gray-400 mt-2"> Complete</p>
            <p className="text-sm text-gray-400 mt-2">2025</p>
          </div>

          <div className=" px-5 py-5 rounded-2xl shadow-2xl space-y-2 border-2 bg-white/5  border-white/10 hover:border-blue-500/50  transition-transform duration-300 hover:scale-105">
            <h3 className="text-xl font-semibold text-blue-400">
              6-Month Full-Stack Course
            </h3>
            <p className="text-gray-300">Programming Hero — Batch 13</p>
            <p className="text-sm text-gray-400 mt-2">Full-Stack Development</p>
            <p className="text-sm text-gray-400 mt-2">Running </p>
          </div>
        </div>
      </motion.section>

      {/* ───── Skills ───── */}
      <motion.section id="skills" {...fadeUp} className=" py-5 px-8 md:px-16">
        <h2 className="text-3xl md:text-4xl font-bold text-center mb-12">
          Skills & Expertise
        </h2>

        <div className="max-w-5xl mx-auto grid grid-cols-1 md:grid-cols-2 gap-6">
          {/* Languages & Frameworks */}
          <motion.div
            whileHover={{ scale: 1.02 }}
            className="bg-white/5 border border-white/10 hover:border-blue-500/50 p-8 rounded-2xl transition-colors duration-300"
          >
            <h3 className="text-blue-400 font-semibold text-xl mb-6 flex items-center gap-2">
              <span>💻</span> Languages & Frameworks
            </h3>
            <div className="grid grid-cols-3 gap-5">
              {skills.map((name, i) => (
                <div
                  key={name}
                  className="flex flex-col items-center gap-2 group"
                >
                  <div className="w-14 h-14 flex items-center justify-center bg-white/5 rounded-xl group-hover:bg-blue-500/10 transition-colors duration-200 border border-white/10">
                    <img
                      src={skillIcons[i]}
                      alt={name}
                      className="w-9 h-9 object-contain"
                    />
                  </div>
                  <span className="text-xs text-gray-400 group-hover:text-white transition-colors">
                    {name}
                  </span>
                </div>
              ))}
            </div>
          </motion.div>

          {/* Tools */}
          <motion.div
            whileHover={{ scale: 1.02 }}
            className="bg-white/5 border border-white/10 hover:border-purple-500/50 p-8 rounded-2xl transition-colors duration-300"
          >
            <h3 className="text-purple-400 font-semibold text-xl mb-6 flex items-center gap-2">
              <span>🛠️</span> Tools & Platforms
            </h3>
            <div className="flex flex-col gap-4">
              {tools.map((tool) => (
                <div
                  key={tool.name}
                  className="flex items-center gap-4 p-3 bg-white/5 rounded-xl hover:bg-purple-500/10 transition-colors duration-200 border border-white/5"
                >
                  <div className="w-11 h-11 flex items-center justify-center bg-white/10 rounded-lg">
                    <img
                      src={tool.icon}
                      alt={tool.name}
                      className="w-7 h-7 object-contain"
                    />
                  </div>
                  <span className="text-gray-200 font-medium">{tool.name}</span>
                </div>
              ))}
            </div>
          </motion.div>
        </div>
      </motion.section>

      {/* ───── Projects ───── */}
      <motion.section id="projects" {...fadeUp} className="py-5 px-8 md:px-16">
        <h2 className="text-3xl md:text-4xl font-bold text-center mb-12">
          Projects
        </h2>
        {/* project-1 */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          <div className="border rounded-2xl p-5  border-white/10 hover:border-blue-500/50  transition-transform duration-300  hover:-translate-y-2">
            <div className="overflow-hidden rounded-xl">
              <img
                className="w-full h-auto transition-transform duration-300 hover:scale-105"
                src="/library-management.png"
                alt="Library Project"
              />
            </div>

            <h2 className="text-xl font-semibold mt-4">
              Library Management System
            </h2>

            <p className="text-gray-500 text-sm mt-2">
              A web app to manage books, users and borrowing system.
            </p>

            <div className="flex gap-3 mt-4">
              <a target="_blank"
                className="btn btn-outline btn-success "
                href="https://library-managment-th.netlify.app/"
              >
                View Live
              </a>

              <a target="_blank"
                className="btn btn-outline btn-info"
                href="https://github.com/touhidhasan8/Library-Management-System"
              >
                Github
              </a>
            </div>
          </div>
          {/* Project-2 */}





          {/*           <div className="border rounded-2xl p-5  border-white/10 hover:border-blue-500/50  transition-transform duration-300  hover:-translate-y-2">
            <div className="overflow-hidden rounded-xl">
              <img
                className="w-full h-auto transition-transform duration-300 hover:scale-105"
                src="./payoo-Bank.png"
                alt="payoo-Bank"
              />
            </div>

            <h2 className="text-xl font-semibold mt-4">Payoo Bank</h2>

            <p className="text-gray-500 text-sm mt-2">
              A web app to manage users, accounts, transactions, deposits,
              withdrawals, and digital payments securely in an online banking
              system.
            </p>

            <div className="flex gap-3 mt-4">
              <a
                className="btn btn-outline btn-success"
                href="https://touhidhasan8.github.io/Payoo-Bank-/"
              >
                View Live
              </a>

              <a
                className="btn btn-outline btn-info"
                href="https://github.com/touhidhasan8/Payoo-Bank-"
              >
                Github
              </a>
            </div>
          </div> */}

          <div className="border rounded-2xl p-5  border-white/10 hover:border-blue-500/50  transition-transform duration-300  hover:-translate-y-2">
            <div className="overflow-hidden rounded-xl"></div>

            <h2 className="text-xl font-semibold mt-4"></h2>

            <p className="text-gray-500 text-sm  flex justify-center md:mt-38">
              Coming Soon 🚀 ---
            </p>

            <div className="flex gap-3 mt-4"></div>
          </div>

          {/* Project-3 */}
          <div className="border rounded-2xl p-5  border-white/10 hover:border-blue-500/50  transition-transform duration-300  hover:-translate-y-2">
            <div className="overflow-hidden rounded-xl"></div>

            <h2 className="text-xl font-semibold mt-4"></h2>

            <p className="text-gray-500 text-sm  flex justify-center md:mt-38">
              Coming Soon 🚀 ---
            </p>

            <div className="flex gap-3 mt-4"></div>
          </div>
        </div>
      </motion.section>

      {/* ───── Contact ───── */}
      <motion.section id="contact" {...fadeUp} className="py-5 px-8 md:px-16">
        <h2 className="text-3xl md:text-4xl font-bold text-center mb-12">
          Contact
        </h2>

        <motion.div
          whileHover={{ scale: 1.02 }}
          className=" bg-white/5 border border-white/10 p-8 rounded-2xl max-w-lg mx-auto space-y-4 text-center"
        >
          <p className="text-gray-300">
            📧{" "}
            <a
              href="mailto:touhidhasan1200@gmail.com"
              className="text-blue-400 hover:underline"
            >
              touhidhasan1200@gmail.com
            </a>
          </p>
          <p className="text-gray-300">
            📞{" "}
            <a
              href="tel:+8801406499770"
              className="hover:text-white transition-colors"
            >
              +880 1406-499770
            </a>
          </p>

          <div className="flex items-center justify-center gap-6 pt-2">
            <a
              href="https://www.linkedin.com/in/touhid-hasann/"
              target="_blank"
              rel="noopener noreferrer"
              className="text-3xl text-gray-400 hover:text-blue-500 transition-colors duration-200"
            >
              <FaLinkedin />
            </a>
            <a
              href="https://www.facebook.com/touhidhasan4"
              target="_blank"
              rel="noopener noreferrer"
              className="text-3xl text-gray-400 hover:text-blue-600 transition-colors duration-200"
            >
              <FaFacebook />
            </a>
            <a
              href="https://www.instagram.com/touhidhasan4/?hl=en"
              target="_blank"
              rel="noopener noreferrer"
              className="text-3xl text-gray-400 hover:text-pink-500 transition-colors duration-200"
            >
              <FaInstagramSquare />
            </a>
          </div>
        </motion.div>
      </motion.section>

      {/* ───── Footer ───── */}
      <motion.footer
        initial={{ opacity: 0 }}
        whileInView={{ opacity: 1 }}
        transition={{ duration: 1 }}
        className="border-t border-white/10 text-center py-6 text-gray-500 text-sm"
      >
        © 2025 Touhid Hasan. All rights reserved.
      </motion.footer>
    </div>
  );
};

export default App;
