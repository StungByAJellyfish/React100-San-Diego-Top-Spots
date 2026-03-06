const TopSpot = ({ name, description, location }) => {
    const lat = location[0];
    const long = location[1];
    const mapURL = `https://maps.google.com/?q=${lat},${long}`;

    return (
        <div data-testid="topspot">
            <h4>{name}</h4>
            <p>{description}</p>
            <strong>Location: </strong>
            <a href={mapURL} target="_blank" rel="noopener noreferrer" className="btn btn-primary">Open in Google Maps</a>
        </div>
    );
};

export default TopSpot;