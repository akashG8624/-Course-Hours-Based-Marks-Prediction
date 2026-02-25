import React, { useEffect, useState } from "react";
import axios from "axios";
import Button from "react-bootstrap/Button";
import Card from "react-bootstrap/Card";
import Modal from "react-bootstrap/Modal";
import Form from "react-bootstrap/Form";

export default function StudentOperations() {
  const [studentData, setStudentData] = useState([]);
  const [showModal, setShowModal] = useState(false);
  const [currentStudent, setCurrentStudent] = useState(null);
  const [updatedName, setUpdatedName] = useState("");
  const [updatedCourses, setUpdatedCourses] = useState("");
  const [updatedMarks, setUpdatedMarks] = useState("");

  // Fetch students
  useEffect(() => {
    const getStudentData = async () => {
      try {
        const res = await axios.get("http://127.0.0.1:8000/ap/add/");
        setStudentData(res.data);
      } catch (error) {
        console.error("Data not found:", error);
      }
    };
    getStudentData();
  }, []);


  const handleDelete = async (id) => {
    try {
      await axios.delete(`http://127.0.0.1:8000/api/operation/${id}/`);
      setStudentData(studentData.filter((stu) => stu.id !== id));
      alert("Student deleted successfully");
    } catch (error) {
      console.error("Error deleting student:", error);
      alert("Failed to delete student");
    }
  };


  const handleUpdateClick = (stu) => {
    setCurrentStudent(stu);
    setUpdatedName(stu.name);
    setUpdatedCourses(stu.number_of_courses);
    setUpdatedMarks(stu.marks);
    setShowModal(true);
  };

  
  const handleUpdateSubmit = async () => {
    try {
      const res = await axios.patch(
        `http://127.0.0.1:8000/api/add/${currentStudent.id}/`,
        {
          name: updatedName,
          number_of_courses: updatedCourses,
          marks: updatedMarks,
        }
      );

      setStudentData(
        studentData.map((stu) =>
          stu.id === currentStudent.id ? res.data : stu
        )
      );

      setShowModal(false);
      alert("Student updated successfully");
    } catch (error) {
      console.error("Error updating student:", error);
      alert("Failed to update student");
    }
  };

  return (
    <div
      style={{
        display: "flex",
        flexWrap: "wrap",
        gap: "20px",
        justifyContent: "center",
      }}
    >
      {studentData.map((stu) => (
        <Card key={stu.id} style={{ width: "18rem" }}>
          <Card.Img
            variant="top"
            src={stu.image || "https://via.placeholder.com/150"}
            style={{ height: "180px", objectFit: "cover" }}
          />
          <Card.Body>
            <Card.Title>{stu.name}</Card.Title>
            <Card.Text>
              Courses: {stu.number_of_courses} <br />
              Marks: {stu.marks}
            </Card.Text>

            <div style={{ display: "flex", gap: "10px", alignItems: "center" }}>
              <Button variant="warning" onClick={() => handleUpdateClick(stu)}>
                Update
              </Button>
              <Button variant="danger" onClick={() => handleDelete(stu.id)}>
                Delete
              </Button>
            </div>
          </Card.Body>
        </Card>
      ))}

      <Modal show={showModal} onHide={() => setShowModal(false)}>
        <Modal.Header closeButton>
          <Modal.Title>Update Student</Modal.Title>
        </Modal.Header>
        <Modal.Body>
          <Form>
            <Form.Group className="mb-3">
              <Form.Label>Name</Form.Label>
              <Form.Control
                type="text"
                value={updatedName}
                onChange={(e) => setUpdatedName(e.target.value)}
              />
            </Form.Group>

            <Form.Group className="mb-3">
              <Form.Label>Number of Courses</Form.Label>
              <Form.Control
                type="number"
                value={updatedCourses}
                onChange={(e) => setUpdatedCourses(e.target.value)}
              />
            </Form.Group>

            <Form.Group className="mb-3">
              <Form.Label>Marks</Form.Label>
              <Form.Control
                type="number"
                value={updatedMarks}
                onChange={(e) => setUpdatedMarks(e.target.value)}
              />
            </Form.Group>
          </Form>
        </Modal.Body>
        <Modal.Footer>
          <Button variant="secondary" onClick={() => setShowModal(false)}>
            Close
          </Button>
          <Button variant="primary" onClick={handleUpdateSubmit}>
            Save Changes
          </Button>
        </Modal.Footer>
      </Modal>
    </div>
  );
}
