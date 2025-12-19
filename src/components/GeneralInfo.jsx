import { useState } from 'react';
import '../styles/main.css';

function GeneralInfo(){
    const [person, setPerson] = useState({name:'',email:'',phone:''});
    const [isEditing,setIsEditing] = useState(true);

    const handleChange = (e) => {
        const { name,value } = e.target;
        setPerson({ ...person, [name]: value });

    };

    const handleSubmit = (e) => {
        e.preventDefault();
        setIsEditing(false);
    };

    const handleEdit = () => {
        setIsEditing(true);
    };

    return (
        <div className="section-container">
            <h2>General Information</h2>
            {isEditing ? (
                <form onSubmit={handleSubmit}>
                    <div className="input-group">
                        <label>Name:</label>
                        <input
                            type="text"
                            name="name"
                            value={person.name}
                            onChange={handleChange}
                            />
                    </div>
                    <div className="input-group">
                        <label>Email:</label>
                        <input 
                            type="email"
                            name="email"
                            value={person.email}
                            onChange={handleChange}
                            />

                    </div>
                    <div className="input-group">
                        <label>Phone:</label>
                        <input
                            type="tel"
                            name="phone"
                            value={person.phone}
                            onChange={handleChange}>
                        </input>

                    </div>
                    <button type="submit">Submit</button>
                </form>
            ):(
                // VIEW MODE
                <div className="view-mode">
                    <div className="view-header">
                        <h3>{person.name || "Your Name"}</h3>
                        <button onClick={handleEdit} className="edit-btn">Edit</button>
                    </div>
                    <div className="view-details">
                        <p><strong>Email:</strong>{person.email}</p>
                        <p><strong>Phone:</strong>{person.phone}</p>

                    </div>

            
        </div>
    )};
    </div>);
};





export default GeneralInfo;