import React from "react"

export default function Joke(props) {
    const [isShown, setIsShown] = React.useState(false)

    function toggleShown() {
        setIsShown(prevShown => !prevShown)
    }
    
    return (
        <div>
            {props.setup && <h3>{props.setup}</h3>}
            {isShown ? <p>{props.punchline}</p> : null} {/*So This is telling us that if [isShown] is equal to {props.punchline}.
                                                           then the text should show if we press save. But it wont show because
                                                           the value inside our State is(false) which means is not equal. But if
                                                           we change the value inside our State to(true) then it will show*/}
                                                             
            <button onClick={toggleShown}> {isShown ? "Hide" : "Show"} punchline</button>  
            <hr />
        </div>
    )
}