import Form from 'react-bootstrap/Form';
import { useState } from 'react';
import axios from "axios"
import Button from 'react-bootstrap/Button';
import "./studentData.css";


function StudentData() {
    const [name,setName] = useState("")
    const [courses,setcourses] = useState("")
    const [marks,setMarks] = useState("")
    const [image,setimage] = useState(null)

    const handelSubmit = async(e) =>{
        e.preventDefault()
        const formData = new FormData();
        formData.append("name",name)
        formData.append("number_of_courses",courses)
        formData.append("marks",marks)
        formData.append("image",image)
        try {
            await axios.post("http://127.0.0.1:8000/ap/add/",formData, {
                headers :{
                    "Content-Type" : "multipart/form-data"
                }
            })
            setName("")
            setcourses("")
            setMarks("")
            setimage(null)
            alert("student data added successfully")

        }catch (error){
            console.error(error)
            alert("Error submitting data ❌");
        }
    }

  return (
    <Form className="formdata" onSubmit={handelSubmit}>
      <Form.Group className="mb-3">
        <Form.Label>Student Name</Form.Label>
        <Form.Control type="text" placeholder="Full name" value = {name} onChange={(e)=>setName(e.target.value)}/>
      </Form.Group>
      <Form.Group className="mb-3">
        <Form.Label>Number Of courses</Form.Label>
        <Form.Control placeholder="please enter count more than 0" type="number"  value = {courses} onChange={(e)=>setcourses(e.target.value)}/>     
      </Form.Group>
          <Form.Group className="mb-3">
        <Form.Label>MARKS</Form.Label>
        <Form.Control placeholder="please enter marks greater than 0 and less than 100" type="number"  value = {marks} onChange={(e)=>setMarks(e.target.value)}/>     
      </Form.Group>
            <Form.Group className="mb-3">
        <Form.Label>Image</Form.Label>
        <Form.Control type="file"  onChange={(e)=>setimage(e.target.files[0])}/>     
      </Form.Group>
    <Button variant="success" type='submit'>Success</Button>
    </Form>
  );
}

export default StudentData;