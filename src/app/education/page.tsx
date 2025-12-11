// app/education/page.tsx
export default function Education() {
  const educationHistory = [
    {
      school: "Naga College Foundation",
      degree: "Bachelor of Science in Information Technology",
      year: "2024-2025",
      description: "Second Year",
    },
    {
      school: "Calabanga National Science High School",
      degree: "High School Graduate",
      year: "2023-2024",
      description: "Senior High School - CSS-STRAND",
    },
  ];

  return (
    <div className="max-w-3xl mx-auto">
      <h1 className="text-3xl font-bold mb-8 border-b pb-2">Education</h1>
      
      <div className="space-y-8">
        {educationHistory.map((edu, index) => (
          <div key={index} className="flex flex-col md:flex-row gap-4 md:gap-8 p-4 bg-white rounded-lg shadow-sm border hover:shadow-md transition">
            <div className="md:w-1/4">
              <span className="inline-block px-3 py-1 bg-gray-100 text-gray-600 rounded-full text-sm font-semibold">
                {edu.year}
              </span>
            </div>
            <div className="md:w-3/4">
              <h3 className="text-xl font-bold text-gray-900">{edu.school}</h3>
              <p className="text-blue-600 font-medium mb-2">{edu.degree}</p>
              <p className="text-gray-600">{edu.description}</p>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}