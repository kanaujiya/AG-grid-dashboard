import { useCallback, useMemo, useRef, useState } from "react";
import { AgGridReact } from "ag-grid-react";

const Table = ({
  colDefs,
  rowData,
  onGridReady,
  filterColumns,
  showExportData,
  quickFilterText = "",
  ...props
}) => {
  const gridRef = useRef(null);
  const [searchText, setSearchText] = useState("");
  const [showColumnFilter, setShowColumnFilter] = useState(false);
  const [columnVisibility, setColumnVisibility] = useState(() => {
    const initial = {};
    colDefs.forEach((col) => {
      initial[col.field] = true;
    });
    return initial;
  });

  const defaultColDef = useMemo(
    () => ({
      sortable: true,
      filter: true,
      resizable: true,
      floatingFilter: true,
      minWidth: 100,
    }),
    []
  );

  const handleGridReady = useCallback(
    (params) => {
      gridRef.current = params.api;
      if (onGridReady) {
        onGridReady(params);
      }
    },
    [gridRef]
  );

  const handleExport = useCallback(() => {
    // console.log(gridRef.current);
    if (gridRef.current) {
      const timestamp = new Date().getTime();
      const fileName = `employee-data-${timestamp}.csv`;
      gridRef.current.exportDataAsCsv({
        fileName: fileName,
      });
    }
  }, [gridRef]);

  const handleSearchChange = useCallback((e) => {
    setSearchText(e.target.value);
  }, []);

  const toggleColumnVisibility = useCallback(
    (field) => {
      setColumnVisibility((prev) => {
        const newVisibility = { ...prev, [field]: !prev[field] };

        if (gridRef.current) {
          gridRef.current.setColumnsVisible([field], newVisibility[field]);
        }

        return newVisibility;
      });
    },
    [gridRef]
  );

  const visibleColDefs = useMemo(() => {
    return colDefs.map((col) => ({
      ...col,
      hide: !columnVisibility[col.field],
    }));
  }, [colDefs, columnVisibility]);

  return (
    <div>
      <div className="mb-3 d-flex justify-content-between align-items-center gap-3 flex-wrap">
        {/* Search Input */}
        <input
          type="text"
          className="form-control"
          placeholder="Search across all columns..."
          value={searchText}
          onChange={handleSearchChange}
          style={{ maxWidth: "400px" }}
        />

        {/* Actions */}
        <div className="d-flex gap-2">
          {filterColumns && (
            <button
              className="btn btn-outline-secondary"
              onClick={() => setShowColumnFilter(!showColumnFilter)}
            >
              ☰ Columns
            </button>
          )}
          {showExportData && (
            <button className="btn btn-primary" onClick={handleExport}>
              Export to CSV
            </button>
          )}
        </div>
      </div>

      {/* Column Filter Dropdown */}
      {showColumnFilter && (
        <div className="mb-3 p-3 border rounded bg-white shadow-sm">
          <h6 className="mb-3 fw-semibold">Show/Hide Columns</h6>
          <div className="row">
            {colDefs.map((col) => (
              <div key={col.field} className="col-md-3 col-sm-6 mb-2">
                <div className="form-check">
                  <input
                    className="form-check-input"
                    type="checkbox"
                    id={`col-${col.field}`}
                    checked={columnVisibility[col.field]}
                    onChange={() => toggleColumnVisibility(col.field)}
                  />
                  <label
                    className="form-check-label"
                    htmlFor={`col-${col.field}`}
                  >
                    {col.headerName}
                  </label>
                </div>
              </div>
            ))}
          </div>
        </div>
      )}

      <div className="ag-theme-quartz" style={{ height: 600, width: "100%" }}>
        <AgGridReact
          ref={gridRef}
          rowData={rowData}
          columnDefs={visibleColDefs}
          defaultColDef={defaultColDef}
          pagination={true}
          paginationPageSize={10}
          paginationPageSizeSelector={[10, 20, 50, 100]}
          rowSelection="multiple"
          quickFilterText={searchText}
          onGridReady={handleGridReady}
          animateRows={true}
          {...props}
        />
      </div>
    </div>
  );
};

export default Table;
