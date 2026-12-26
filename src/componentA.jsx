import './ComponentA.css';

function CompA() {
  return (
    <>
      <h1>Hello from Component A!</h1>
      <button onClick={() => alert("Hi from Component A !")}>
        Click From A
      </button>
    </>
  );
}

export default CompA;