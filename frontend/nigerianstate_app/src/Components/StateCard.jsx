
function StateCard({state}) {
    return(
        <div>
            <h3>{state.name}</h3>
            <p>Capital: {state.capital}</p>
            <p>Region: {state.region}</p>
            <p>Slogan: {state.slogan}</p>
            <p>Population: {state.population}</p>
            <p>Landmark: {state.landmark}</p>
        </div>
    )
}
export default StateCard