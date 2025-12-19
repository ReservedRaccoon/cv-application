import { useState } from 'react';
import '../styles/main.css'

function Education(){
    const [education,setEducation] = useState({school:'',study:'',date:''});
    const [isEditing,setIsEditing] = useState(true);

    const handleChange= (e)=>{
        const { name,value } = e.target;
        setEducation({ ...education,[name]: value});


    };

    const handleSubmit = (e) => {
        e.preventDefault();
        setIsEditing(false);
    }

    return (
        <div className="section-container">
            <h2>Education Experience</h2>
            {isEditing ?(
                <form onSubmit={handleSubmit}>
                    <div className="input-group">
                        <label>School Name:</label>
                        <input
                            type="text"
                            name="school"
                            value={education.school}
                            onChange={handleChange}>
                        </input>
                    </div>
                    <div className="input-group">
                        <label>Title Of Study:</label>
                        <input
                            type="text"
                            name="study"
                            value={education.study}
                            onChange={handleChange}></input>


                    </div>
                    <div className="input-group">
                        <label>Date of Study:</label>
                        <input
                            type="date"
                            name="date"
                            value={education.date}
                            onChange={handleChange}></input>

                    </div>
                    <button type="submit">Submit</button>
                </form>):(
                    <div className="view-mode">
                        <p><strong>School:</strong>{education.school}</p>
                        <p><strong>Study:</strong>{education.study}</p>
                        <p><strong>Date:</strong>{education.date}</p>
                        <button onClick={() => setIsEditing(true)}>Edit</button>
                    </div>
                )}
            
        </div>
    )


        
}
export default Education;