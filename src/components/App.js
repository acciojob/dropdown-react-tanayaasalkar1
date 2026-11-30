
function App() {
    const [selectedState, setSelectedState] = useState(0);
    const [selectedCity, setSelectedCity] = useState(0);
    const [selectedLandmark, setSelectedLandmark] = useState(0);

    // Get currently selected data
    const currentState = states[selectedState];
    const currentCity = currentState.city[selectedCity];
    const currentLandmark = currentCity.landmarks[selectedLandmark];

    // Handle State change
    function handleStateChange(e) {
        setSelectedState(Number(e.target.value));

        // Reset dependent dropdowns
        setSelectedCity(0);
        setSelectedLandmark(0);
    }

    // Handle City change
    function handleCityChange(e) {
        setSelectedCity(Number(e.target.value));

        // Reset Landmark dropdown
        setSelectedLandmark(0);
    }

    // Handle Landmark change
    function handleLandmarkChange(e) {
        setSelectedLandmark(Number(e.target.value));
    }

    return (
        <div id="main">

            {/* State Dropdown */}
            <select
                id="state"
                value={selectedState}
                onChange={handleStateChange}
            >
                {states.map((state, index) => (
                    <option value={index} key={index}>
                        {state.name}
                    </option>
                ))}
            </select>

            {/* City Dropdown */}
            <select
                id="city"
                value={selectedCity}
                onChange={handleCityChange}
            >
                {currentState.city.map((city, index) => (
                    <option value={index} key={index}>
                        {city.name}
                    </option>
                ))}
            </select>

            {/* Landmark Dropdown */}
            <select
                id="landmark"
                value={selectedLandmark}
                onChange={handleLandmarkChange}
            >
                {currentCity.landmarks.map((landmark, index) => (
                    <option value={index} key={index}>
                        {landmark.name}
                    </option>
                ))}
            </select>

            {/* State Details */}
            <div id="state-name">
                {currentState.name}
            </div>

            <div id="state-description">
                {currentState.description}
            </div>

            {/* City Details */}
            <div id="city-name">
                {currentCity.name}
            </div>

            <div id="city-description">
                {currentCity.description}
            </div>

            {/* Landmark Details */}
            <div id="landmark-name">
                {currentLandmark.name}
            </div>

            <div id="landmark-description">
                {currentLandmark.description}
            </div>

        </div>
    );
}
