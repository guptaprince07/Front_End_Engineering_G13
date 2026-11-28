// function Login(){
//     const usernameRef=useref(null);
//     const passwordRef=useRef(null);

//     function submit_form(e){
//         e.preventDefault();
//         console.log(usernameRef.current.value);
//         console.log(passwordRef.current.value);
//     }
//     return(
//         <form onSubmit={submit_form}>
//             <input type='text' ref={usernameRef} id="'username"/><br/>
//             <input type='password' ref={passwordRef} id='password'/><br/>
//             <input type='submit' value='SUBMIT FORM'/>
//         </form>
//     )
// }

function HiddenCounter(){
    const countRef=useRef(0);

    useEffect(()=>{console.log('re-render....')});
    function incr(){
        countRef.current++;
        console.log(countRef.current);
    }
    return (
        <>
        <button onClick={incr}>Increment</button>
        <h3>{countRef.current}</h3>
        </>
    );
}
export default HiddenCounter