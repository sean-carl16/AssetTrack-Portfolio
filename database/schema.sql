
CREATE TABLE assets (
    id INTEGER GENERATED ALWAYS AS IDENTITY PRIMARY KEY,

    name VARCHAR(150) NOT NULL,

    category VARCHAR(30) NOT NULL
        CHECK (category IN (
            'Computer',
            'Printer',
            'Networking',
            'Peripheral'
        )),

    status VARCHAR(30) NOT NULL DEFAULT 'Available'
        CHECK (status IN (
            'Available',
            'In Use',
            'Under Maintenance',
            'Retired'
        )),

    location VARCHAR(150) NOT NULL

    created_at TIMESTAMPTZ DEFAULT CURRENT_TIMESTAMP
);