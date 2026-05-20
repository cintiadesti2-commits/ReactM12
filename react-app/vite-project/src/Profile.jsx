/*function Profile(props) {
    return (
        <div>
            <h3>Nama: {props.name}</h3>
            <p>Role: {props.role}</p>
        </div>
    );
}
export default Profile*/


function Profile({name, role}) {
  return (
    <div>
      <h3>Nama: {name}</h3>
      <p>Role: {role}</p>
      <button onClick={() => setShowList(!showList)}>
  {showList ? "Sembunyikan" : "Tampilkan"}
</button>

    </div>
  );
}

export default Profile;

