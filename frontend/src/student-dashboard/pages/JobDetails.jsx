
import { useNavigate, useParams } from "react-router-dom";
import { useState } from "react";

const jobs = [
  {
    id: 1,
    company: "Infosys",
    role: "Systems Engineer",
    location: "Pune",
    salary: "₹4.5 LPA",
    type: "Full Time",
    description:
      "Work with development teams to design, develop, test and maintain software applications.",
    eligibility: [
      "B.E / B.Tech / MCA",
      "Minimum 60% academic score",
      "No active backlogs"
    ],
    skills: ["Java", "SQL", "Problem Solving", "Communication"]
  },
  {
    id: 2,
    company: "TCS",
    role: "Graduate Trainee",
    location: "Mumbai",
    salary: "₹3.8 LPA",
    type: "Full Time",
    description:
      "Assist technical teams in software development, testing and application support.",
    eligibility: [
      "B.E / B.Tech / BCA / MCA",
      "Minimum 60% academic score",
      "No active backlogs"
    ],
    skills: ["Java", "Python", "SQL", "Communication"]
  },
  {
    id: 3,
    company: "Accenture",
    role: "Associate Software Engineer",
    location: "Bengaluru",
    salary: "₹4.6 LPA",
    type: "Full Time",
    description:
      "Contribute to software engineering projects and collaborate with cross-functional teams.",
    eligibility: [
      "Bachelor's degree in a relevant discipline",
      "Basic programming knowledge",
      "Good communication skills"
    ],
    skills: ["Java", "React", "SQL", "Problem Solving"]
  }
];

export default function JobDetails() {
  const { id } = useParams();
  const navigate = useNavigate();
  const [message, setMessage] = useState("");

  const job = jobs.find((item) => item.id === Number(id));

  if (!job) {
    return (
      <div className="dashboard-page">
        <h2>Job Not Found</h2>
        <p>The requested job could not be found.</p>
        <button className="primary-button" onClick={() => navigate("/student/jobs")}>
          Back to Jobs
        </button>
      </div>
    );
  }

  const handleApply = () => {
    setMessage("Application feature will be connected to the backend next.");
  };

  return (
    <div className="dashboard-page">
      <div className="page-heading">
        <div>
          <p className="page-subtitle">PLACEMENT OPPORTUNITIES</p>
          <h1>Job Details</h1>
          <p>Review the opportunity before applying.</p>
        </div>
        <button
          className="secondary-button"
          onClick={() => navigate("/student/jobs")}
        >
          Back to Jobs
        </button>
      </div>

      <section className="job-detail-card">
        <div className="job-detail-header">
          <div>
            <span className="job-company">{job.company}</span>
            <h2>{job.role}</h2>
            <p>{job.location} · {job.type}</p>
          </div>
          <div className="job-salary">
            <span>Salary</span>
            <h3>{job.salary}</h3>
          </div>
        </div>

        <hr />

        <section className="job-detail-section">
          <h3>About the Job</h3>
          <p>{job.description}</p>
        </section>

        <section className="job-detail-section">
          <h3>Eligibility Criteria</h3>
          <ul>
            {job.eligibility.map((item, index) => (
              <li key={index}>{item}</li>
            ))}
          </ul>
        </section>

        <section className="job-detail-section">
          <h3>Required Skills</h3>
          <div className="job-skill-list">
            {job.skills.map((skill) => (
              <span key={skill}>{skill}</span>
            ))}
          </div>
        </section>

        <div className="job-apply-area">
          <button className="primary-button" onClick={handleApply}>
            Apply Now
          </button>
          {message && <p className="profile-message">{message}</p>}
        </div>
      </section>
    </div>
  );
}
