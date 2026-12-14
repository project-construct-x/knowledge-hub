import { Boxes } from "lucide-react";

const ONTOLOGIES_URL = "https://project-construct-x.github.io/constructx-ontologies/";

export default function Ontologies() {
  return (
    <div
      className="page-container animate-fade-in"
      style={{ display: "flex", flexDirection: "column", height: "100%", width: "100%" }}
    >
      {/* Header */}
      <div className="page-header">
        <div className="page-header-icon">
          <Boxes size={22} />
        </div>
        <div>
          <div className="page-header-title">Ontologien</div>
          <div className="page-header-sub">
            <a
              href={ONTOLOGIES_URL}
              target="_blank"
              rel="noopener noreferrer"
              style={{ color: "inherit", textDecoration: "underline" }}
            >
              Construct-X Ontologies
            </a>{" "}
            – gemeinsame Begriffe für Personen, Organisationen, Adressen und
            Lieferprozesse
          </div>
        </div>
      </div>

      {/* Eingebettete Seite */}
      <div className="card" style={{ flex: 1, minHeight: 0, overflow: "hidden", padding: 0 }}>
        <iframe
          src={ONTOLOGIES_URL}
          title="Construct-X Ontologies"
          style={{ width: "100%", height: "100%", border: "none", display: "block" }}
        />
      </div>
    </div>
  );
}
