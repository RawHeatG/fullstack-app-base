import axios from "axios";
import { useState } from "react";
import { Link } from "react-router-dom";

const carbonIndexToNumberMap = {
  "very low": 10,
  low: 25,
  moderate: 50,
  high: 75,
  "very high": 100,
};

function HomePage() {
  const [selectedDate, setSelectedDate] = useState();
  const [carbonLookups, setCarbonLookups] = useState();

  const apiEndpoint = "https://api.carbonintensity.org.uk/intensity/";

  const onDateClick = async (e) => {
    console.log(e.target.value);
    setSelectedDate(e.target.value);
    await fetchCarbonData(selectedDate);
  };

  const fetchCarbonData = async (selectedDate) => {
    const dateObject = new Date(selectedDate);
    const isoStringUTC = dateObject.toISOString();
    console.log(isoStringUTC);
    try {
      const res = await axios(`${apiEndpoint}${isoStringUTC}`);
      console.log(res.data.data, res.data.data?.[0]?.intensity?.index);
      if (res.data.data?.[0]?.intensity?.index !== undefined) {
        const carbonIndex = res.data.data?.[0]?.intensity?.index;
        //ToDo add check if the value is not in the map, do a fallback or error
        const carbonValue = carbonIndexToNumberMap[carbonIndex];
        console.log(carbonValue);
        await axios.post("/api/carbonIndexes", {
          date: selectedDate,
          carbonIndex: carbonIndex,
        });
      }
    } catch (error) {
      console.error(error);
    }
  };

  return (
    <div className="home-page">
      <h1>Welcome to my app</h1>

      <input type="date" onChange={onDateClick} value={selectedDate} />
      <button
        disabled={!selectedDate}
        onClick={() => fetchCarbonData(selectedDate)}
      >
        Fetch Carbon Index
      </button>

      {carbonLookups?.length ? (
        <>
          {carbonLookups.map(({ date, carbonIndex }) => (
            <>
              {date} and {carbonIndex}
            </>
          ))}
        </>
      ) : (
        <h2>No Lookup History</h2>
      )}
    </div>
  );
}

export default HomePage;
