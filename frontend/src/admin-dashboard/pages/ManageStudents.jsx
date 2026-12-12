
import { useState } from 'react'

function ManageStudents() {
  const [students, setStudents] = useState(() =>
    JSON.parse(localStorage.getItem('demoStudents') || '[]')
  )

  const [search, setSearch] = useState('')

  const [selectedStudent, setSelectedStudent] = useState(null)

  const filteredStudents = students.filter((student) => {
    const searchText = search.toLowerCase()

    return (
      student.fullName?.toLowerCase().includes(searchText) ||
      student.email?.toLowerCase().includes(searchText) ||
      student.college?.toLowerCase().includes(searchText) ||
      student.course?.toLowerCase().includes(searchText)
    )
  })

  const deleteStudent = (email) => {
    const confirmDelete = window.confirm(
      'Are you sure you want to delete this student?'
    )

    if (!confirmDelete) return

    const updatedStudents = students.filter(
      (student) => student.email !== email
    )

    setStudents(updatedStudents)
    localStorage.setItem(
      'demoStudents',
      JSON.stringify(updatedStudents)
    )

    if (selectedStudent?.email === email) {
      setSelectedStudent(null)
    }
  }

  return (
    <div className="admin-manage-page">
      <div className="admin-page-heading">
        <div>
          <h1>Manage Students</h1>
          <p>View and manage student registrations.</p>
        </div>

        <div className="admin-total-count">
          Total Students: <strong>{students.length}</strong>
        </div>
      </div>

      <section className="admin-panel">
        <div className="admin-student-toolbar">
          <input
            type="text"
            placeholder="Search by name, email, college or course..."
            value={search}
            onChange={(event) => setSearch(event.target.value)}
          />
        </div>

        {filteredStudents.length === 0 ? (
          <div className="admin-empty-state">
            <span>🎓</span>
            <h3>No students found</h3>
            <p>
              {students.length === 0
                ? 'Student registrations will appear here.'
                : 'Try searching with a different keyword.'}
            </p>
          </div>
        ) : (
          <div className="admin-table-wrapper">
            <table className="admin-table">
              <thead>
                <tr>
                  <th>Student Name</th>
                  <th>Email</th>
                  <th>Phone</th>
                  <th>College</th>
                  <th>Course</th>
                  <th>Actions</th>
                </tr>
              </thead>

              <tbody>
                {filteredStudents.map((student, index) => (
                  <tr key={student.email || index}>
                    <td>
                      <strong>{student.fullName}</strong>
                    </td>
                    <td>{student.email}</td>
                    <td>{student.phone}</td>
                    <td>{student.college}</td>
                    <td>{student.course}</td>
                    <td>
                      <div className="admin-table-actions">
                        <button
                          className="admin-view-button"
                          onClick={() => setSelectedStudent(student)}
                        >
                          View
                        </button>

                        <button
                          className="admin-delete-button"
                          onClick={() => deleteStudent(student.email)}
                        >
                          Delete
                        </button>
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </section>

      {selectedStudent && (
        <div
          className="admin-modal-overlay"
          onClick={() => setSelectedStudent(null)}
        >
          <div
            className="admin-student-modal"
            onClick={(event) => event.stopPropagation()}
          >
            <div className="admin-modal-heading">
              <h2>Student Details</h2>

              <button
                onClick={() => setSelectedStudent(null)}
                aria-label="Close"
              >
                ×
              </button>
            </div>

            <div className="admin-student-details">
              <div>
                <span>Full Name</span>
                <strong>{selectedStudent.fullName}</strong>
              </div>

              <div>
                <span>Email Address</span>
                <strong>{selectedStudent.email}</strong>
              </div>

              <div>
                <span>Phone Number</span>
                <strong>{selectedStudent.phone}</strong>
              </div>

              <div>
                <span>College</span>
                <strong>{selectedStudent.college}</strong>
              </div>

              <div>
                <span>Course</span>
                <strong>{selectedStudent.course}</strong>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  )
}

export default ManageStudents
