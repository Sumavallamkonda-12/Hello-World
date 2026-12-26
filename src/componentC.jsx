import './ComponentC.css';
function ComponentC() 
{
    function TestC()
    {
        alert("Hi from Component C !");
    }

    return(
        <>
            <div className="compC">
                <h1>Hello from Component C!</h1>
            </div>
            <button onClick={TestC}>Click From C</button>
        </>
    );
}

export default ComponentC;