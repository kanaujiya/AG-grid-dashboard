import { Navbar, Container, Form, FormControl, Dropdown } from 'react-bootstrap';

function Header() {
    return (
        <Navbar
            className="bg-white shadow-sm border-bottom sticky-top"
            expand="lg"
            style={{ zIndex: 999 }}
        >
            <Container fluid className="px-4 py-2">
                {/* Search Form */}
                <Form className="d-flex flex-grow-1" style={{ maxWidth: '500px' }}>
                    <FormControl
                        type="search"
                        placeholder="Search..."
                        className="rounded-pill border-secondary-subtle"
                        style={{
                            padding: '0.5rem 1.25rem',
                            fontSize: '0.9rem',
                            transition: 'all 0.3s ease'
                        }}
                        aria-label="Search"
                    />
                </Form>

                {/* Header Actions */}
                <div className="d-flex align-items-center gap-4">
                    {/* Notification Icon */}
                    <div className="position-relative fs-4" style={{ cursor: 'pointer' }}>
                        🔔
                        <span
                            className="position-absolute top-0 start-100 translate-middle badge rounded-pill bg-danger"
                            style={{ fontSize: '0.7rem', padding: '0.15rem 0.4rem' }}
                        >
                            3
                        </span>
                    </div>

                    {/* User Dropdown */}
                    <Dropdown align="end">
                        <Dropdown.Toggle
                            variant="transparent"
                            id="user-dropdown"
                            className="border-0 p-0 shadow-none"
                        >
                            <div
                                className="d-flex align-items-center justify-content-center rounded-circle shadow-sm"
                                style={{
                                    width: '40px',
                                    height: '40px',
                                    background: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)',
                                    cursor: 'pointer',
                                    transition: 'all 0.3s ease'
                                }}
                            >
                                <span className="fs-5">👤</span>
                            </div>
                        </Dropdown.Toggle>

                        <Dropdown.Menu className="border-0 shadow mt-2 rounded-3">
                            <Dropdown.Item href="#profile" className="py-2">Profile</Dropdown.Item>
                            <Dropdown.Item href="#settings" className="py-2">Settings</Dropdown.Item>
                            <Dropdown.Divider />
                            <Dropdown.Item href="#logout" className="py-2">Logout</Dropdown.Item>
                        </Dropdown.Menu>
                    </Dropdown>
                </div>
            </Container>
        </Navbar>
    );
}

export default Header;
