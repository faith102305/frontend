// app/page.tsx
import Link from "next/link";

export default function Home() {
  return (
    <div className="flex flex-col items-center justify-center min-h-[80vh] text-center">
      <h1 className="text-4xl sm:text-6xl font-extrabold tracking-tight text-gray-900 mb-6">
        Hi, I&apos;m <span className="text-blue-600">Faith Modilla</span>.
      </h1>
      <p className="text-xl text-gray-600 mb-8 max-w-2xl">
        I am a passionate developer/designer/creator building digital experiences. 
        Welcome to my corner of the internet.
      </p>
      
      <div className="flex gap-4">
        <Link 
          href="/about" 
          className="px-6 py-3 rounded-lg bg-blue-600 text-white font-medium hover:bg-blue-700 transition"
        >
          More About Me
        </Link>
        <Link 
          href="/contact" 
          className="px-6 py-3 rounded-lg border border-gray-300 bg-white text-gray-700 font-medium hover:bg-gray-50 transition"
        >
          Get in Touch
        </Link>
      </div>
    </div>
  );
}