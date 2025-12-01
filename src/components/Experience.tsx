import { Briefcase, Calendar } from "lucide-react";
import { motion } from "framer-motion";

const Experience = () => {
  const experienceItems = [
    {
      title: "Website Design & Development Intern",
      company: "BM e-Solutions, Chennai",
      date: "June 2025 – July 2025",
      responsibilities: [
        "Designed and developed responsive websites using HTML, CSS, JavaScript, and WordPress.",
        "Customized WordPress themes, improved UI/UX flow and navigation.",
        "Built responsive layouts using Bootstrap to enhance device compatibility.",
        "Supported bug fixing, testing, and performance optimization activities.",
      ],
    },
  ];

  return (
    <motion.section
      id="experience"
      className="py-20 bg-card"
      initial="hidden"
      whileInView="visible"
      viewport={{ once: true, amount: 0.3 }}
    >
      <div className="container mx-auto px-4">
        {/* Heading */}
        <motion.h2
          className="text-3xl md:text-5xl font-heading font-bold text-center mb-4"
          variants={{ hidden: { opacity: 0, y: 50 }, visible: { opacity: 1, y: 0, transition: { duration: 0.6 } } }}
        >
          Work Experience
        </motion.h2>

        {/* Divider */}
        <motion.div
          className="h-1 w-24 bg-gradient-to-r from-primary to-accent mx-auto rounded-full mb-16"
          variants={{ hidden: { scaleX: 0 }, visible: { scaleX: 1, transition: { duration: 0.6, delay: 0.2 } } }}
        />

        <div className="max-w-4xl mx-auto relative">
          {/* Timeline Line */}
          <motion.div
            className="absolute left-8 top-0 bottom-0 w-0.5 bg-gradient-to-b from-primary to-accent hidden md:block"
            variants={{ hidden: { height: 0 }, visible: { height: "100%", transition: { duration: 0.8 } } }}
          />

          {experienceItems.map((item, index) => (
            <motion.div
              key={index}
              className="relative bg-secondary p-8 rounded-2xl border border-border shadow-lg hover:shadow-xl transition-shadow ml-0 md:ml-16 mb-12"
              variants={{ hidden: { opacity: 0, x: 50 }, visible: { opacity: 1, x: 0, transition: { duration: 0.6, delay: index * 0.3 } } }}
            >
              <div className="absolute -left-4 top-8 w-8 h-8 bg-primary rounded-full border-4 border-background hidden md:block" />

              <div className="flex flex-col md:flex-row md:items-start md:justify-between gap-4 mb-6">
                <div>
                  <h3 className="text-2xl font-heading font-bold text-primary mb-2">{item.title}</h3>
                  <p className="text-lg font-semibold text-foreground">{item.company}</p>
                </div>
                <div className="flex items-center gap-2 text-muted-foreground">
                  <Calendar size={18} />
                  <span className="font-medium">{item.date}</span>
                </div>
              </div>

              <ul className="space-y-3 text-foreground">
                {item.responsibilities.map((resp, i) => (
                  <motion.li
                    key={i}
                    className="flex items-start gap-3"
                    variants={{ hidden: { opacity: 0, x: 20 }, visible: { opacity: 1, x: 0, transition: { duration: 0.5, delay: i * 0.2 } } }}
                  >
                    <div className="mt-1.5 w-2 h-2 rounded-full bg-primary flex-shrink-0" />
                    <span>{resp}</span>
                  </motion.li>
                ))}
              </ul>
            </motion.div>
          ))}
        </div>
      </div>
    </motion.section>
  );
};

export default Experience;
