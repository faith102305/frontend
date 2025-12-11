// app/contact/page.tsx
export default function Contact() {
  return (
    <div className="max-w-2xl mx-auto">
      <h1 className="text-3xl font-bold mb-6 border-b pb-2">Contact Me</h1>
      <p className="text-gray-600 mb-8">
        Have a question or want to work together? Feel free to reach out using the form below or via email.
      </p>

      <div className="bg-white p-8 rounded-xl shadow-sm border">
        <form className="space-y-6">
          <div>
            <label htmlFor="name" className="block text-sm font-medium text-gray-700">Name</label>
            <input 
              type="text" 
              id="name" 
              className="mt-1 block w-full rounded-md border border-gray-300 px-3 py-2 focus:border-blue-500 focus:outline-none" 
              placeholder="Your Name"
            />
          </div>
          
          <div>
            <label htmlFor="email" className="block text-sm font-medium text-gray-700">Email</label>
            <input 
              type="email" 
              id="email" 
              className="mt-1 block w-full rounded-md border border-gray-300 px-3 py-2 focus:border-blue-500 focus:outline-none" 
              placeholder="you@example.com"
            />
          </div>

          <div>
            <label htmlFor="message" className="block text-sm font-medium text-gray-700">Message</label>
            <textarea 
              id="message" 
              rows={4}
              className="mt-1 block w-full rounded-md border border-gray-300 px-3 py-2 focus:border-blue-500 focus:outline-none" 
              placeholder="How can I help you?"
            ></textarea>
          </div>

          <button 
            type="button" 
            className="w-full bg-blue-600 text-white py-2 px-4 rounded-md hover:bg-blue-700 transition"
          >
            Send Message
          </button>
        </form>

        <div className="mt-8 pt-8 border-t text-center">
          <p className="text-gray-600">Or email me directly at:</p>
          <a href="mailto:contact@mywebsite.com" className="text-blue-600 font-bold hover:underline">
            modillafaith4@gmail.com
          </a>
        </div>
      </div>
    </div>
  );
}