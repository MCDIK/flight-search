CREATE TABLE IF NOT EXISTS cities (
  id SERIAL PRIMARY KEY,
  name VARCHAR(100) NOT NULL,
  code CHAR(3) NOT NULL UNIQUE,
  country VARCHAR(100) NOT NULL DEFAULT 'Turkey'
);

CREATE TABLE IF NOT EXISTS airlines (
  id SERIAL PRIMARY KEY,
  name VARCHAR(100) NOT NULL,
  code CHAR(2) NOT NULL UNIQUE,
  logo_url VARCHAR(255)
);

CREATE TABLE IF NOT EXISTS flights (
  id SERIAL PRIMARY KEY,
  flight_number VARCHAR(10) NOT NULL,
  airline_id INTEGER NOT NULL REFERENCES airlines(id),
  origin_id INTEGER NOT NULL REFERENCES cities(id),
  destination_id INTEGER NOT NULL REFERENCES cities(id),
  departure_time TIME NOT NULL,
  arrival_time TIME NOT NULL,
  price DECIMAL(10,2) NOT NULL,
  duration_minutes INTEGER NOT NULL,
  capacity INTEGER NOT NULL DEFAULT 180,
  available_seats INTEGER NOT NULL DEFAULT 150,
  days_of_week INTEGER[] NOT NULL DEFAULT '{0,1,2,3,4,5,6}'
);
