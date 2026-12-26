import './ComponentA.css';
function ComponentA() 
{
    function TestA()
    {
        alert("Hi from Component A !");
    }

    return(
        <>
            <div className="compA">
                <h1>Hello from Component A!</h1>
            </div>
            <button onClick={TestA}>Click From A</button>
        </>
    );
}

export default ComponentA;