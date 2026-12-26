import './ComponentC.css';

function CompC() {
  return (
    <>
      <h1>Hello from Component C!</h1>
      <button onClick={() => alert("Hi from Component C !")}>
        Click From C
      </button>
    </>
  );
}

export default CompC;