import { useState } from "react";
import { motion } from "framer-motion";
import { Section, SectionTitle } from "@/components/SectionComponents";
import { Link } from "react-router-dom";

const scheduleData = [
  { time: "9:00 - 10:30", mon: "Kids (3-5)", tue: "", wed: "Kids (3-5)", thu: "", fri: "Kids (3-5)", sat: "Competitive" },
  { time: "10:00 - 11:30", mon: "", tue: "", wed: "", thu: "", fri: "", sat: "Adult" },
  { time: "10:30 - 12:00", mon: "Kids (6-8)", tue: "", wed: "Kids (6-8)", thu: "", fri: "Kids (6-8)", sat: "" },
  { time: "14:00 - 15:30", mon: "Kids (3-5)", tue: "Kids (6-8)", wed: "Kids (3-5)", thu: "Kids (6-8)", fri: "Kids (3-5)", sat: "" },
  { time: "16:00 - 18:00", mon: "Teen", tue: "Teen", wed: "Teen", thu: "Teen", fri: "Teen", sat: "" },
  { time: "18:00 - 19:30", mon: "Competitive", tue: "Competitive", wed: "Competitive", thu: "Competitive", fri: "", sat: "" },
  { time: "19:00 - 20:30", mon: "", tue: "Adult", wed: "", thu: "Adult", fri: "", sat: "" },
];

const filters = ["All", "Kids", "Teen", "Adult", "Competitive"];

const dayLabels = ["mon", "tue", "wed", "thu", "fri", "sat"] as const;
const dayNames = ["Mon", "Tue", "Wed", "Thu", "Fri", "Sat"];

const Schedule = () => {
  const [filter, setFilter] = useState("All");

  const filteredSchedule = scheduleData.filter((row) => {
    if (filter === "All") return true;
    return dayLabels.some((d) => row[d].toLowerCase().includes(filter.toLowerCase()));
  });

  const highlightCell = (value: string) => {
    if (!value) return "";
    if (filter !== "All" && !value.toLowerCase().includes(filter.toLowerCase())) return "opacity-30";
    return "";
  };

  const cellColor = (value: string) => {
    if (!value) return "";
    if (value.includes("Kids")) return "bg-blue-50 text-blue-800 border-blue-200";
    if (value.includes("Teen")) return "bg-purple-50 text-purple-800 border-purple-200";
    if (value.includes("Adult")) return "bg-teal-50 text-teal-800 border-teal-200";
    if (value.includes("Competitive")) return "bg-amber-50 text-amber-800 border-amber-200";
    return "bg-muted";
  };

  return (
    <>
      <section className="relative py-20 md:py-28 gradient-navy">
        <div className="container mx-auto px-4">
          <motion.div initial={{ opacity: 0, y: 30 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.6 }} className="max-w-3xl">
            <h1 className="text-4xl md:text-5xl lg:text-6xl font-heading font-black text-primary-foreground mb-4">
              Class <span className="text-gradient-gold">Schedule</span>
            </h1>
            <p className="text-lg text-primary-foreground/70">Find the perfect class time for your schedule.</p>
          </motion.div>
        </div>
      </section>

      <Section>
        {/* Filters */}
        <div className="flex flex-wrap gap-2 mb-8 justify-center">
          {filters.map((f) => (
            <button
              key={f}
              onClick={() => setFilter(f)}
              className={`px-5 py-2 rounded-full text-sm font-semibold transition-colors ${
                filter === f ? "bg-primary text-primary-foreground" : "bg-muted text-muted-foreground hover:bg-border"
              }`}
            >
              {f}
            </button>
          ))}
        </div>

        {/* Table */}
        <div className="overflow-x-auto rounded-xl border border-border">
          <table className="w-full min-w-[700px]">
            <thead>
              <tr className="bg-primary text-primary-foreground">
                <th className="px-4 py-3 text-left text-sm font-heading font-bold">Time</th>
                {dayNames.map((d) => (
                  <th key={d} className="px-4 py-3 text-center text-sm font-heading font-bold">{d}</th>
                ))}
              </tr>
            </thead>
            <tbody>
              {filteredSchedule.map((row, i) => (
                <tr key={row.time} className={i % 2 === 0 ? "bg-background" : "bg-muted/50"}>
                  <td className="px-4 py-3 text-sm font-semibold text-foreground whitespace-nowrap">{row.time}</td>
                  {dayLabels.map((d) => (
                    <td key={d} className="px-2 py-2 text-center">
                      {row[d] && (
                        <span className={`inline-block px-2 py-1 text-xs font-medium rounded-md border transition-opacity ${cellColor(row[d])} ${highlightCell(row[d])}`}>
                          {row[d]}
                        </span>
                      )}
                    </td>
                  ))}
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        <div className="text-center mt-8">
          <Link
            to="/contact"
            className="inline-flex items-center gap-2 px-8 py-3 bg-gold text-primary font-bold rounded-md hover:bg-gold-light transition-colors shadow-gold text-sm"
          >
            Book a Class
          </Link>
        </div>
      </Section>
    </>
  );
};

export default Schedule;
