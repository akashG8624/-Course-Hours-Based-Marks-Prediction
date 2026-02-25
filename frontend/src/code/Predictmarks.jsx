import React, { useState } from "react";
import axios from "axios";
import "./PredictMarks.css"

export default function PredictMarks() {

  const [courses,setCourses] = useState("");
  const [time,setTime] = useState("");
  const [result,setResult] = useState(null);

  const handleSubmit = async () => {

    if(!courses || !time){
      alert("Enter values");
      return;
    }

    try{
      const res = await axios.post(
        "http://127.0.0.1:8000/ap/predict/",
        {
          number_of_courses:Number(courses),
          time_study:Number(time)
        }
      );

      setResult(res.data.prediction);

    }catch(err){
      console.log(err);
      alert("Error");
    }
  };

  return(
   <div className="predict-container">

    <div className="predict-card">
      <h2>Study Prediction</h2>

      <input
        type="number"
        placeholder="Number of courses"
        onChange={(e)=>setCourses(e.target.value)}
      />

      <input
        type="number"
        placeholder="Study hours"
        onChange={(e)=>setTime(e.target.value)}
      />

      <button onClick={handleSubmit}>Predict</button>

      {result !== null && (
        <h3 className="result">
          Predicted Marks: {result.toFixed(2)}
        </h3>
      )}
    </div>

  </div>
  );
}
