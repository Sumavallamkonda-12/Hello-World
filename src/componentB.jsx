import './ComponentB.css';

function CompB() {
  return (
    <>
      <h1>Hello from Component B!</h1>
      <button onClick={() => alert("Hi from Component B !")}>
        Click From B
      </button>
    </>
  );
}

export default CompB;