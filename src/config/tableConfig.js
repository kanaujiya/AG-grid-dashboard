export const columnDefs = [
    { 
        field: "id", 
        headerName: "ID",
        width: 80,
        filter: 'agNumberColumnFilter',
        pinned: 'left'
    },
    { 
        field: "firstName", 
        headerName: "First Name",
        width: 130,
        filter: 'agTextColumnFilter'
    },
    { 
        field: "lastName", 
        headerName: "Last Name",
        width: 130,
        filter: 'agTextColumnFilter'
    },
    { 
        field: "email", 
        headerName: "Email",
        width: 220,
        filter: 'agTextColumnFilter'
    },
    { 
        field: "department", 
        headerName: "Department",
        width: 140,
        filter: 'agTextColumnFilter'
    },
    { 
        field: "position", 
        headerName: "Position",
        width: 180,
        filter: 'agTextColumnFilter'
    },
    { 
        field: "salary", 
        headerName: "Salary",
        width: 120,
        filter: 'agNumberColumnFilter',
        valueFormatter: params => {
            return params.value ? `$${params.value.toLocaleString()}` : '';
        }
    },
    { 
        field: "hireDate", 
        headerName: "Hire Date",
        // width: 130,
        filter: 'agDateColumnFilter',
        valueFormatter: params => {
            if (!params.value) return '';
            return new Date(params.value).toLocaleDateString();
        }
        
    },
    { 
        field: "age", 
        headerName: "Age",
        width: 90,
        filter: 'agNumberColumnFilter'
    },
    { 
        field: "location", 
        headerName: "Location",
        width: 140,
        filter: 'agTextColumnFilter'
    },
    { 
        field: "performanceRating", 
        headerName: "Performance",
        width: 140,
        filter: 'agNumberColumnFilter',
        cellRenderer: params => {
            if (!params.value) return '';
            const rating = params.value;
            const stars = '⭐'.repeat(Math.round(rating));
            return `${stars} (${rating})`;
        }
    },
    { 
        field: "projectsCompleted", 
        headerName: "Projects",
        width: 120,
        filter: 'agNumberColumnFilter'
    },
    { 
        field: "isActive", 
        headerName: "Status",
        width: 110,
        filter: 'agTextColumnFilter',
        cellRenderer: params => {
            const isActive = params.value;
            return isActive ? 'Active' : 'Inactive';
        }
    },
    { 
        field: "skills", 
        headerName: "Skills",
        width: 250,
        filter: 'agTextColumnFilter',
        valueFormatter: params => {
            return Array.isArray(params.value) ? params.value.join(', ') : '';
        }
    },
    { 
        field: "manager", 
        headerName: "Manager",
        width: 150,
        filter: 'agTextColumnFilter',
        valueFormatter: params => {
            return params.value || 'N/A';
        }
    },
];