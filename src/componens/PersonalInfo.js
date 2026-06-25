//components/PersonalInfo.js
function PersonalInfo() {
    const name = "John Doe";
        const role = "Software Developer";
    const location = "San Francisco";
    const email = "john.doe@example.com";

    return (
        <div className="personal-info">
            <h2 className="name">{name}</h2>
            <p className="role">Role: {role}</p>
            <p className="location">Location: {location}</p>
            <p className="email">Email: {email}</p>
        </div>
    );
}
export default PersonalInfo;