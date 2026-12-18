function ProfileHeader({ user }) {
  return (
    <div className="profile-header">

      <h1>{user.name}</h1>

      <p>{user.email}</p>

      <h3>{user.role}</h3>

    </div>
  );
}

export default ProfileHeader;