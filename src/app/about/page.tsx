// app/about/page.tsx
export default function About() {
  
  // Data lists
  const skills = ["Video Editor", "Photo Editing", "Copywriting", "Storytelling"];
  const hobbies = ["Dancing 💃", "Reading Books 📚", "Local Food 🍽️", "Nature 🌿"];

  return (
    <div className="max-w-4xl mx-auto bg-green-50 p-8 rounded-3xl shadow-md border border-green-100">
      
      {/* HEADER */}
      <h1 className="text-3xl font-bold mb-6 border-b-2 border-green-200 pb-2 text-green-900">
        About Me
      </h1>
      
      {/* BIO TEXT */}
      <div className="prose lg:prose-xl text-green-800 mb-8">
        <p className="mb-4">
          Hello! I&apos;m a dedicated professional based in <span className="font-bold text-green-700">Calabanga, Camarines Sur</span>. 
          I have a passion for solving complex problems and learning new technologies.
        </p>
        <p>
          When I&apos;m not working, you can find me exploring the outdoors or reading a good book.
          I believe in continuous learning and striving for excellence in everything I do.
        </p>
      </div>

      {/* GRID: Skills & Hobbies */}
      <div className="grid md:grid-cols-2 gap-6 mb-8">
        
        {/* SKILLS COLUMN */}
        <div className="bg-white p-6 rounded-xl shadow-sm border border-green-100 h-full">
          <h2 className="text-xl font-bold mb-4 text-green-900">My Skills</h2>
          <div className="flex flex-wrap gap-2">
            {skills.map((skill) => (
              <button 
                key={skill} 
                className="px-4 py-2 bg-green-100 text-green-800 border border-green-300 rounded-lg text-sm font-semibold hover:bg-green-600 hover:text-white hover:border-green-600 transition-all transform hover:scale-105 active:scale-95"
              >
                {skill}
              </button>
            ))}
          </div>
        </div>

        {/* HOBBIES COLUMN */}
        <div className="bg-white p-6 rounded-xl shadow-sm border border-green-100 h-full">
          <h2 className="text-xl font-bold mb-4 text-green-900">My Hobbies</h2>
          <div className="flex flex-wrap gap-2">
            {hobbies.map((hobby) => (
              <button 
                key={hobby} 
                className="px-4 py-2 bg-yellow-50 text-yellow-800 border border-yellow-200 rounded-lg text-sm font-semibold hover:bg-yellow-400 hover:text-white hover:border-yellow-400 transition-all transform hover:scale-105 active:scale-95"
              >
                {hobby}
              </button>
            ))}
          </div>
        </div>
      </div>

      {/* MAIN CTA BUTTON */}
      <div className="text-center">
        <a 
          href="/contact" 
          className="inline-block px-8 py-3 bg-green-600 text-white font-bold rounded-full shadow-lg hover:bg-green-700 hover:shadow-xl transition-all transform hover:-translate-y-1"
        >
          Work With Me
        </a>
      </div>

    </div>
  );
}