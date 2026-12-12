
import { useState } from 'react'

const initialSkills = [
  { id: 1, name: 'Java', category: 'Programming', level: 'Advanced' },
  { id: 2, name: 'Python', category: 'Programming', level: 'Intermediate' },
  { id: 3, name: 'React.js', category: 'Frontend', level: 'Intermediate' },
  { id: 4, name: 'HTML & CSS', category: 'Frontend', level: 'Advanced' },
  { id: 5, name: 'MySQL', category: 'Database', level: 'Intermediate' },
  { id: 6, name: 'Git & GitHub', category: 'Tools', level: 'Beginner' },
]

function Skills() {
  const [skills, setSkills] = useState(initialSkills)
  const [skillName, setSkillName] = useState('')
  const [category, setCategory] = useState('Programming')
  const [level, setLevel] = useState('Beginner')
  const [message, setMessage] = useState('')

  const handleAddSkill = (event) => {
    event.preventDefault()

    const cleanName = skillName.trim()

    if (!cleanName) {
      setMessage('Please enter a skill name.')
      return
    }

    const alreadyExists = skills.some(
      (skill) => skill.name.toLowerCase() === cleanName.toLowerCase()
    )

    if (alreadyExists) {
      setMessage('This skill has already been added.')
      return
    }

    const newSkill = {
      id: Date.now(),
      name: cleanName,
      category,
      level,
    }

    setSkills((previous) => [...previous, newSkill])
    setSkillName('')
    setMessage('Skill added successfully.')
  }

  const handleRemoveSkill = (id) => {
    setSkills((previous) =>
      previous.filter((skill) => skill.id !== id)
    )
    setMessage('Skill removed successfully.')
  }

  const handleLevelChange = (id, newLevel) => {
    setSkills((previous) =>
      previous.map((skill) =>
        skill.id === id
          ? { ...skill, level: newLevel }
          : skill
      )
    )
    setMessage('Skill proficiency updated.')
  }

  const categories = [
    'Programming',
    'Frontend',
    'Backend',
    'Database',
    'Tools',
    'Soft Skills',
    'Other',
  ]

  const skillCount = skills.length
  const advancedCount = skills.filter(
    (skill) => skill.level === 'Advanced'
  ).length

  return (
    <div className="skills-page">
      <div className="page-heading">
        <div>
          <h1>My Skills</h1>
          <p>Manage your skills and showcase your abilities to recruiters.</p>
        </div>
      </div>

      <section className="skills-statistics">
        <div className="skill-stat-card">
          <div className="skill-stat-icon">✧</div>
          <div>
            <p>Total Skills</p>
            <h2>{skillCount}</h2>
          </div>
        </div>

        <div className="skill-stat-card">
          <div className="skill-stat-icon advanced-icon">✓</div>
          <div>
            <p>Advanced Skills</p>
            <h2>{advancedCount}</h2>
          </div>
        </div>

        <div className="skill-stat-card">
          <div className="skill-stat-icon category-icon">▤</div>
          <div>
            <p>Categories</p>
            <h2>{new Set(skills.map((skill) => skill.category)).size}</h2>
          </div>
        </div>
      </section>

      <section className="profile-card add-skill-card">
        <div className="profile-card-heading">
          <div>
            <h2>Add a New Skill</h2>
            <p>Add a skill and select your proficiency level.</p>
          </div>
          <span className="academic-icon">+</span>
        </div>

        <form onSubmit={handleAddSkill}>
          <div className="skill-form-grid">
            <div className="form-group">
              <label htmlFor="skillName">Skill Name</label>
              <input
                id="skillName"
                type="text"
                placeholder="Example: Java, React, Python"
                value={skillName}
                onChange={(event) => setSkillName(event.target.value)}
              />
            </div>

            <div className="form-group">
              <label htmlFor="skillCategory">Category</label>
              <select
                id="skillCategory"
                value={category}
                onChange={(event) => setCategory(event.target.value)}
              >
                {categories.map((item) => (
                  <option key={item}>{item}</option>
                ))}
              </select>
            </div>

            <div className="form-group">
              <label htmlFor="skillLevel">Proficiency Level</label>
              <select
                id="skillLevel"
                value={level}
                onChange={(event) => setLevel(event.target.value)}
              >
                <option>Beginner</option>
                <option>Intermediate</option>
                <option>Advanced</option>
              </select>
            </div>

            <div className="skill-add-button">
              <button type="submit" className="primary-button">
                + Add Skill
              </button>
            </div>
          </div>
        </form>
      </section>

      {message && (
        <p className="profile-message" role="status">
          {message}
        </p>
      )}

      <section className="profile-card">
        <div className="profile-card-heading">
          <div>
            <h2>My Technical & Professional Skills</h2>
            <p>Update proficiency or remove skills from your profile.</p>
          </div>
          <span className="skills-count">{skillCount} Skills</span>
        </div>

        {skills.length === 0 ? (
          <div className="empty-skills">
            <span>✧</span>
            <h3>No skills added yet</h3>
            <p>Start adding your skills using the form above.</p>
          </div>
        ) : (
          <div className="skills-list">
            {skills.map((skill) => (
              <div className="skill-row" key={skill.id}>
                <div className="skill-main-info">
                  <div className="skill-letter">
                    {skill.name.charAt(0).toUpperCase()}
                  </div>

                  <div>
                    <h3>{skill.name}</h3>
                    <span>{skill.category}</span>
                  </div>
                </div>

                <div className="skill-level-control">
                  <label htmlFor={`level-${skill.id}`}>
                    Proficiency
                  </label>
                  <select
                    id={`level-${skill.id}`}
                    value={skill.level}
                    onChange={(event) =>
                      handleLevelChange(skill.id, event.target.value)
                    }
                  >
                    <option>Beginner</option>
                    <option>Intermediate</option>
                    <option>Advanced</option>
                  </select>
                </div>

                <button
                  type="button"
                  className="remove-skill-button"
                  onClick={() => handleRemoveSkill(skill.id)}
                  aria-label={`Remove ${skill.name}`}
                >
                  Remove
                </button>
              </div>
            ))}
          </div>
        )}
      </section>
    </div>
  )
}

export default Skills
