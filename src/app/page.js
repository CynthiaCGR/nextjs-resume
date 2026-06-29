export default function Home() {
  return (
    <main className="max-w-4xl mx-auto bg-white shadow-lg rounded-lg my-10 p-8">

      {/* Header */}
      <header className="text-center mb-6">
        <h1 className="text-4xl font-bold text-gray-900">
          Cynthia Guerra Rondon
        </h1>

        <p className="text-gray-600 mt-2">
          cynthiag2004@gmail.com | (727) 614-6782 | St. Petersburg, FL
        </p>
        <p className="mt-4 text-gray-700">
    Business Analytics & Information Systems Student with a concentration in
    Cybersecurity. Passionate about data analytics, cybersecurity, and
    problem-solving through technology.
  </p>

      </header>

      {/* Education */}
      <section className="mb-8">
        <h2 className="text-2xl font-semibold text-center mb-6">
          Education
        </h2>

        <div className="mb-5">
          <div className="flex justify-between">
            <h3 className="font-bold">
              University of South Florida
            </h3>
            <p className="text-gray-600">
              Tampa, FL
            </p>
          </div>

          <span className="font-semibold">
        
            Bachelor of Science in Business Analytics & Information Systems,
            Cybersecurity
          </span>
          <p> </p>
          <span className="font-semibold">GPA: 3.9</span>

          <p>
            Relevant Courses: Data Analytics for Business, AI & Analytics
          </p>

          <p>Expected Graduation: May 2027</p>
        </div>

        <div>
          <div className="flex justify-between">
            <h3 className="font-bold">
              St. Petersburg College
            </h3>

            <p className="text-gray-600">
              St. Petersburg, FL
            </p>
          </div>

          <span className="font-semibold">Associate of Arts </span> 
          <p>

          </p>

          <span className="font-semibold">GPA: 3.9</span>

          <p>Graduated: May 2025</p>
        </div>
      </section>

      {/* Experience */}
      <section className="mb-8">
        <h2 className="text-2xl font-semibold text-center mb-6">
          Experience
        </h2>

        <div className="mb-6">
          <div className="flex justify-between">
            <h3 className="font-bold">
              Kobe Japanese Steakhouse
            </h3>

            <span className="text-gray-600">
              St. Petersburg, FL
            </span>
          </div>

          <div className="flex justify-between mb-2">
            <p className="italic">
              Server Assistant / Bar Runner
            </p>

            <p className="italic">
              May 2025 – Aug 2025
            </p>
          </div>

          <ul className="list-disc list-inside space-y-1">
            <li>
              Supported 8 servers in a high-volume dining environment to maintain service speed.
            </li>
            <li>
              Coordinated with restaurant staff to ensure proper food delivery and efficient table service.
            </li>
            <li>
              Prepared and reset dining areas during opening and closing.
            </li>
            <li>
              Communicated between kitchen and service staff to resolve order issues quickly.
            </li>
            <li>
              Assisted with training new employees.
            </li>
          </ul>
        </div>

        <div>
          <div className="flex justify-between">
            <h3 className="font-bold">
              Publix
            </h3>

            <span className="text-gray-600">
              St. Petersburg, FL
            </span>
          </div>

          <div className="flex justify-between mb-2">
            <p className="italic">
              Cashier / Bagger / Stocker / Translator
            </p>

            <p className="italic">
              Jun 2022 – Sep 2023
            </p>
          </div>

          <ul className="list-disc list-inside space-y-1">
            <li>
              Processed high-volume customer transactions accurately.
            </li>
            <li>
              Managed approximately $2,000 in weekly cash handling.
            </li>
            <li>
              Provided Spanish translation for customers and coworkers.
            </li>
            <li>
              Resolved pricing and register discrepancies.
            </li>
            <li>
              Assisted customers with locating products while providing excellent service.
            </li>
          </ul>
        </div>
      </section>

      {/* Leadership */}
      <section className="mb-8">
        <h2 className="text-2xl font-semibold text-center mb-6">
          Leadership & Activities
        </h2>

        <div>
          <div className="flex justify-between">
            <h3 className="font-bold">
              Phi Theta Kappa Honor Society
            </h3>

            <span className="text-gray-600">
              St. Petersburg, FL
            </span>
          </div>

          <div className="flex justify-between mb-2">
            <p className="italic">
              Member
            </p>

            <p className="italic">
              May 2024 – May 2025
            </p>
          </div>

          <ul className="list-disc list-inside space-y-1">
            <li>
              Recognized for academic achievement and excellence.
            </li>
            <li>
              Assisted in organizing campus events.
            </li>
            <li>
              Participated in community outreach and recruitment.
            </li>
            <li>
              Organized volunteer activities.
            </li>
            <li>
              Helped coordinate seasonal festivals for children and families.
            </li>
          </ul>
        </div>
      </section>

      {/* Skills */}
      <section>
        <h2 className="text-2xl font-semibold text-center mb-6">
          Skills
        </h2>

        <div className="space-y-2">
          <p>
            <span className="font-semibold">Technical:</span> Microsoft Excel,
            Tableau, Microsoft Office
          </p>

          <p>
            <span className="font-semibold">Languages:</span> Bilingual
            (Spanish)
          </p>

          <p>
            <span className="font-semibold">Certifications:</span> Florida Food
            Handler Certification
          </p>

          <p>
            <span className="font-semibold">Interests:</span> Data
            Visualization & Organization, Cybersecurity, Statistics, Building
            Custom PCs
          </p>
        </div>
      </section>

      <footer className="text-center text-gray-500 text-sm mt-10 border-t border-gray-300 pt-4">
        © 2026 Cynthia Guerra Rondon
      </footer>

    </main>
  );
}