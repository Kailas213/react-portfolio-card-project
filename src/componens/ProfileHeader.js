function ProfileHeader({ name, title, photo }) {
  return (
    <div className="profile-header">
      <img src={photo} alt={name} className="profile-avatar" />
      <div className="profile-info">
        <h2 className="profile-name">{name}</h2>
        <p className="profile-title">{title}</p>
      </div>
    </div>
  );
}

export default ProfileHeader;
