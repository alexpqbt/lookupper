import { useState } from "react";
import data from "./data/mock.json";

function DocumentsList({ data, filterText }) {
  const query = filterText.toLowerCase();

  const filteredData = data.filter(
    (document) =>
      document.name.toLowerCase().includes(query) ||
      document.code.toLowerCase().includes(query)
  );

  return (
    <ul className="documents">
      {filteredData.map((document) => (
        <DocumentItem key={document.id} document={document} />
      ))}
    </ul>
  );
}

function DocumentItem({ document }) {
  return (
    <li className="document">
      <p>{document.id}</p>
      <p>{document.name}</p>
      <p>{document.code}</p>
    </li>
  );
}

function SearchBar({ filterText, onFilterTextChange }) {
  return (
    <form className="search">
      <input
        type="text"
        name="search"
        id="search"
        placeholder="Search by name or code"
        value={filterText}
        onChange={(e) => onFilterTextChange(e.target.value)}
      />
    </form>
  );
}

function Lookupper({ data }) {
  const [filterText, setFilterText] = useState("");
  return (
    <div className="container">
      <h1 className="title">Compliance Document Lookup</h1>
      <DocumentsList data={data} filterText={filterText} />
      <SearchBar filterText={filterText} onFilterTextChange={setFilterText} />
    </div>
  );
}

function App() {
  return <Lookupper data={data} />;
}

export default App;
