import { useState } from 'react';
import '../styles.main.css';

function Experience(){
    const [exp,setExp] = useState({company:'',position:'',responsibilities:'',start:'',end:''});
    const [isEditing,setIsEditing] = useState(true);

    const handleChange = (e) => {
        const { name, value } = e.target;
        setExp({ ...exp,[name]:value});

    };

    const handleSubmit = (e) => {
        e.preventDefault();
        setIsEditing(false);
    };

    return(
        <div className="section-container">
            <h2>Practical Experience</h2>
            {isEditing?(
                <form onSubmit={handleSubmit}>
                    <div className="input-group">
                        <label>Company name:</label>
                        <input
                        type="text"
                        name="company"
                        value={exp.company}
                        onChange={handleChange}></input>
                    </div>
                    <div className="input-group">
                        <label>Position title:</label>
                        <input
                        type="text"
                        name="position"
                        value={exp.position}
                        onChange={handleChange}></input>
                    </div>
                    <div className="input-group">
                        <label>Responsibilities</label>
                        <textarea name="responsibilities" value={exp.responsibilities} onChange={handleChange}/>

                    </div>
                    <div className="input-group">
                        <label>From:</label>
                        <input type="date" name="start" value={exp.start} onChange={handleChange}/>

                    </div>
                    <div className="input-group">
                        <label>Until:</label>
                        <input
                            type="date"
                            name="end"
                            value={exp.end}
                            onChange={handleChange}/>   

                    </div>
                    <button type="submit">Submit</button>
                </form>
            ):(
                <div className="view-mode">
                    <p><strong>Company:</strong>{exp.company}</p>
                    <p><strong>Position:</strong>{exp.position}</p>
                    <p><strong>Responsibilities</strong>{exp.responsibilities}</p>
                    <p><strong>Duration</strong>{exp.start} to {exp.end}</p>
                    <button onClick={()=>setIsEditing(true)}>Edit</button>
                </div>
            )
        }
        </div>
    )
};
export default Experience;