export default function PrintLetterhead() {
  return (
    <div className="hidden print-letterhead">
      <div>
        <p className="text-lg font-extrabold text-[#184a99]">Reliant Home Health Agency, Inc.</p>
        <p className="text-xs text-gray-600">
          1401 East MacDade Boulevard, Folsom, PA 19033 · NPI: 1609011956
        </p>
      </div>
      <div className="text-right text-xs text-gray-600">
        <p>Office: 610-534-1414 · Fax: 610-534-1433</p>
        <p>Medicare &amp; Medicaid Certified · 49 PA Counties</p>
      </div>
    </div>
  );
}

