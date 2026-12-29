import { motion } from "framer-motion";
import Reveal from "./Reveal";

const experience = [
  {
    company: "Mile9",
    location: "Telangana, India (Remote)",
    period: "May 2024 - Nov 2026",
    role: "Associate Software Engineer",
    highlights: [
      "Built and improved AI-powered radiology dictation workflows, reducing number/unit and spoken-command errors by 67% and 70%.",
      "Delivered report sharing with in-browser PDF generation and WhatsApp/email delivery, plus HTML-to-DOCX conversion for radiology reports.",
      "Created reusable React, TypeScript, and Tailwind components, TanStack tables, and React Query flows while refactoring billing validation.",
      "Established testing conventions and fixed Jest configuration across the monorepo, covering 31 integration tests.",
      "Modernized DICOM desktop uploads and Windows services, and implemented secure DICOM de-identification for Google Cloud Storage.",
    ],
  },
  {
    company: "Mile9",
    location: "Telangana, India (Remote)",
    period: "Oct 2023 - Apr 2024",
    role: "Front-end Developer Intern",
    highlights: [
      "Rebuilt the main data table with TanStack Table, adding column resizing, reordering, grouping, and persisted columns.",
      "Integrated Sentry for application monitoring and led the UI overhaul of the company website.",
    ],
  },
];

const Experience = () => {
  return (
    <div className="p-8 max-w-[800px] mx-auto" id="experience">
      <h1 className="text-3xl text-gray-200 font-bold text-center mb-12">
        Experience
      </h1>
      <motion.div
        className="w-full space-y-8"
        initial="hidden"
        animate="visible"
      >
        {experience.map((exp) => (
          <Reveal width="100%" key={`${exp.company}-${exp.period}`}>
            <motion.div
              initial="hidden"
              whileInView="visible"
              viewport={{ once: false, amount: 0.3 }}
              transition={{ duration: 1 }}
              className="border border-purple-600 p-6
              rounded-lg shadow-md hover:shadow-xl transition-shadow
              duration-300 bg-purple-700/10"
            >
              <h2 className="text-gray-100 text-2xl font-semibold">
                {exp.company}
              </h2>
              <p className="text-gray-200 mt-1">{exp.role}</p>
              <p className="text-gray-400 mt-1">
                {exp.period} | {exp.location}
              </p>
              <ul className="mt-5 space-y-3 text-gray-300">
                {exp.highlights.map((highlight) => (
                  <li key={highlight} className="flex gap-3 leading-relaxed">
                    <span
                      aria-hidden="true"
                      className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-purple-400"
                    />
                    <span>{highlight}</span>
                  </li>
                ))}
              </ul>
            </motion.div>
          </Reveal>
        ))}
      </motion.div>
    </div>
  );
};

export default Experience;
