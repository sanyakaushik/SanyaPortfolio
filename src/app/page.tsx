import Image from "next/image";
import { Inter } from "next/font/google";
import Navbar from "./components/Navbar";
import ThemeToggle from "./components/ThemeToggle";
import RevealOnScroll from "./components/RevealOnScroll";
import ContactForm from "./components/ContactForm";

const inter = Inter({ subsets: ["latin"] });

export default function Home() {
  return (
    <div className="min-h-screen bg-white dark:bg-gray-900 text-gray-900 dark:text-gray-100 transition-colors duration-300">
      <Navbar />
      <ThemeToggle />

      {/* Hero Section */}
      <section className="flex flex-col items-center justify-center min-h-screen text-center px-4 sm:px-6 lg:px-8 bg-gradient-to-b from-white to-gray-100 dark:from-gray-900 dark:to-gray-800">
        <RevealOnScroll>
          <div className="max-w-3xl mx-auto">
            <h1 className="text-4xl sm:text-5xl md:text-6xl font-bold mb-6 bg-clip-text text-transparent bg-gradient-to-r from-blue-600 to-purple-600">
              Hello, I'm <span className="block mt-2">Sanya Kaushik</span>
            </h1>
            <p className="text-xl sm:text-2xl mb-8 text-gray-700 dark:text-gray-300">
              {/* write anything here*/}
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <a
                href="#projects"
                className="px-8 py-3 text-base font-medium rounded-lg shadow-md bg-blue-600 hover:bg-blue-700 text-white transition-colors duration-300"
              >
                View My Work
              </a>
              <a
                href="#contact"
                className="px-8 py-3 text-base font-medium rounded-lg shadow-md bg-white dark:bg-gray-800 hover:bg-gray-100 dark:hover:bg-gray-700 text-gray-900 dark:text-white border border-gray-300 dark:border-gray-600 transition-colors duration-300"
              >
                Contact Me
              </a>
            </div>
          </div>
        </RevealOnScroll>
      </section>

      {/* About Section */}
      <section
        id="about"
        className="py-20 px-4 sm:px-6 lg:px-8 bg-white dark:bg-gray-900"
      >
        <div className="max-w-5xl mx-auto">
          <RevealOnScroll>
            <h2 className="text-3xl sm:text-4xl font-bold mb-10 text-center">
              About Me
            </h2>
          </RevealOnScroll>
          <div className="flex flex-col md:flex-row items-center gap-10">
            <RevealOnScroll direction="right" delay={200}>
              <div className="w-full md:w-full flex justify-center">
                <div className="w-60 h-60 rounded-full overflow-hidden border-4 border-blue-600 shadow-lg">
                  <Image
                    src="/images/pic1.png"
                    alt="Sanya Kaushik"
                    width={240}
                    height={240}
                    className="w-full h-full object-cover"
                  />
                </div>
              </div>
            </RevealOnScroll>
            <RevealOnScroll direction="left" delay={400}>
              <div className="w-full md:w-full">
                <p className="text-lg leading-relaxed mb-6">
                I’m a Computer Engineering graduate student with a strong foundation in full-stack development, systems programming, and secure software design. My recent projects span voice-powered medical assistants, AI-driven lead generation tools, and UI-to-code automation platforms—leveraging technologies like React.js, Python, Node.js, Firebase, and AWS EC2. I’ve also gained hands-on experience in backend automation, web scraping, and cloud deployment during my internships at Classplus.

I enjoy working across the tech stack—from frontend design to backend logic and cloud infrastructure. Currently, I’m exploring emerging fields like cybersecurity and machine learning to expand my problem-solving toolkit. I’m seeking a summer internship where I can apply my skills, contribute to impactful projects, and continue growing as a software engineer.
                </p>
                <p className="text-lg leading-relaxed">
                  When I'm not coding, you can find me swimming or playing
                  badminton. I'm always eager to learn new technologies and
                  improve my skills to build better digital solutions.
                </p>
              </div>
            </RevealOnScroll>
          </div>
        </div>
      </section>

      {/* Skills Section */}
      <section
        id="skills"
        className="py-20 px-4 sm:px-6 lg:px-8 bg-gray-100 dark:bg-gray-800"
      >
        <div className="max-w-5xl mx-auto">
          <RevealOnScroll>
            <h2 className="text-3xl sm:text-4xl font-bold mb-10 text-center">
              Skills & Technologies
            </h2>
          </RevealOnScroll>

          <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 gap-6">
            {/* Skill Items - Replace with your actual skills */}
            {[
              "JavaScript",
              "TypeScript",
              "React",
              "Next.js",
              "Node.js",
              "Tailwind CSS",
              "HTML",
              "CSS",
              "Python",
              "Java",
              "SQL",
              "AWS",
            ].map((skill, index) => (
              <RevealOnScroll key={skill} delay={100 * index}>
                <div className="bg-white dark:bg-gray-700 rounded-lg p-6 shadow-md text-center transform hover:scale-105 transition-transform duration-300">
                  <p className="font-medium">{skill}</p>
                </div>
              </RevealOnScroll>
            ))}
          </div>
        </div>
      </section>

      {/* Projects Section */}
      <section
        id="projects"
        className="py-20 px-4 sm:px-6 lg:px-8 bg-white dark:bg-gray-900"
      >
        <div className="max-w-6xl mx-auto">
          <RevealOnScroll>
            <h2 className="text-3xl sm:text-4xl font-bold mb-10 text-center">
              My Projects
            </h2>
          </RevealOnScroll>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {/* Project Cards */}
            <RevealOnScroll delay={0}>
              <div className="bg-gray-100 dark:bg-gray-800 rounded-lg overflow-hidden shadow-lg group card-hover">
                <Image
                  src="/images/pic2.png"
                  alt="PyLock"
                  width={512}
                  height={512}
                  className="w-full h-full object-cover"
                />
                <div className="p-6">
                  <h3 className="text-xl font-bold mb-2">WireFrame-To-Code</h3>
                  <p className="text-gray-700 dark:text-gray-300 mb-4">
                  Built a full-stack React.js application that converts UI wireframes into responsive code. Deployed on AWS EC2 with secure authentication via Firebase and Drizzle ORM. Implemented system-level debugging and performance tuning in a custom Linux server environment.
                  </p>
                  <div className="flex gap-2">
                    <a
                      href="http://18.225.156.151:3000/"
                      className="px-4 py-2 text-sm font-medium rounded bg-blue-600 hover:bg-blue-700 text-white transition-colors duration-300"
                    >
                      View Project
                    </a>
                  </div>
                </div>
              </div>
            </RevealOnScroll>

            <RevealOnScroll delay={300}>
              <div className="bg-gray-100 dark:bg-gray-800 rounded-lg overflow-hidden shadow-lg group card-hover">
                <Image
                  src="/images/pic3.jpeg"
                  alt="Car"
                  width={512}
                  height={512}
                  className="w-full h-full object-cover"
                />
                <div className="p-6">
                  <h3 className="text-xl font-bold mb-2">
                  AI Medical Voice Agent 
                  </h3>
                  <p className="text-gray-700 dark:text-gray-300 mb-4">
                  Developed a real-time voice-powered medical assistant using Next.js, React, and AssemblyAI for speech recognition and natural language understanding. Integrated Clerk for user authentication and NeonDB for storing conversation history and medical reports. 
                  </p>
                  <div className="flex gap-2">
                    <a
                      href="#"
                      className="px-4 py-2 text-sm font-medium rounded bg-blue-600 hover:bg-blue-700 text-white transition-colors duration-300"
                    >
                      View Project
                    </a>
                  </div>
                </div>
              </div>
            </RevealOnScroll>

            <RevealOnScroll delay={600}>
              <div className="bg-gray-100 dark:bg-gray-800 rounded-lg overflow-hidden shadow-lg group card-hover">
                <Image
                  src="/images/pic4.png"
                  alt="Car"
                  width={512}
                  height={512}
                  className="w-full h-full object-cover"
                />
                <div className="p-6">
                  <h3 className="text-xl font-bold mb-2">Portfolio Website</h3>
                  <p className="text-gray-700 dark:text-gray-300 mb-4">
                  This personal portfolio site showcasing my projects, skills, and contact information, built with Next.js and Tailwind CSS.
                  </p>
                  <div className="flex gap-2">
                    <a
                      href="#"
                      className="px-4 py-2 text-sm font-medium rounded bg-blue-600 hover:bg-blue-700 text-white transition-colors duration-300"
                    >
                      View Project
                    </a>
                  </div>
                </div>
              </div>
            </RevealOnScroll>
          </div>
        </div>
      </section>

      {/* Contact Section */}
      <section
        id="contact"
        className="py-20 px-4 sm:px-6 lg:px-8 bg-gray-100 dark:bg-gray-800"
      >
        <div className="max-w-3xl mx-auto">
          <RevealOnScroll>
            <h2 className="text-3xl sm:text-4xl font-bold mb-10 text-center">
              Get In Touch
            </h2>
          </RevealOnScroll>

          <RevealOnScroll delay={200}>
            <ContactForm />
          </RevealOnScroll>
        </div>
      </section>

      {/* Footer */}
      <footer className="py-8 px-4 sm:px-6 lg:px-8 bg-white dark:bg-gray-900 border-t border-gray-200 dark:border-gray-700">
        <div className="max-w-6xl mx-auto flex flex-col sm:flex-row justify-between items-center">
          <p className="mb-4 sm:mb-0">
            &copy; {new Date().getFullYear()} Sanya Kaushik. All rights
            reserved.
          </p>
          <div className="flex space-x-6">
            <a
              href="https://github.com/sanyakaushik"
              className="text-gray-600 dark:text-gray-400 hover:text-blue-600 dark:hover:text-blue-500 transition-colors duration-300"
              target="_blank"
              rel="noopener noreferrer"
            >
              GitHub
            </a>
            <a
              href="https://www.linkedin.com/in/sanya-kaushik-0865961b9/"
              className="text-gray-600 dark:text-gray-400 hover:text-blue-600 dark:hover:text-blue-500 transition-colors duration-300"
              target="_blank"
              rel="noopener noreferrer"
            >
              LinkedIn
            </a>
          </div>
        </div>
      </footer>
    </div>
  );
}
