import './Users.css';

export default function Users() {
  const studyBuddies = [
    { id: 1, name: 'Niks', major: 'Physics' },
    { id: 2, name: 'Slem', major: 'Biology' },
    { id: 3, name: 'Lips', major: 'History' }
  ];

  return (
    <div className="page">
      <h1>Study Groups</h1>
      <div className="user-list">
        {studyBuddies.map(user => (
          <div key={user.id} className="user-item">
            <div className="avatar">{user.name[0]}</div>
            <div>
              <strong>{user.name}</strong>
              <p>{user.major}</p>
            </div>
            <button className="connect-btn">Message</button>
          </div>
        ))}
      </div>
    </div>
  );
}