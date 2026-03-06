import TopSpot from "./TopSpot";

const TopSpots = ({ spots }) => {
    return (
        <div data-testid="topspots">
            {spots.map((topSpot) => (
                <div key={topSpot.id} className="my-2 bg-light rounded p-2">
                    <TopSpot name={topSpot.name} description={topSpot.description} location={topSpot.location} />
                </div>
            ))}
        </div>
    );
};

export default TopSpots;
