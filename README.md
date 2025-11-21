# viamed-api

Simple API for Viamed technical interview.

## Installation
1. Clone the repository:
```bash
   git clone <repository_url>
   cd viamed-api
```

2. Install dependencies:
```bash
   bun install
```

**This API requires a local CSV file to function.**

Since the application does not use an external database (like SQL or MongoDB), it relies strictly on a file named `users.csv` located in the **root directory** of the project.

**Required Format:**
The file must contain a header row followed by the data. The headers `id`, `name`, `email`, and `age` are mandatory.

## CSV File Example
```csv
id,name,email,age
1,John Doe,john@example.com,28
2,Jane Smith,jane@test.com,34
3,Bob Brown,bob@domain.com,22
```

## Running the Server
To start the server, run:
```bash
    bun run start
```
The server will be accessible at `http://localhost:3000`.
## API Endpoints
- `GET /usuarios`: Retrieve all users.
- `GET /usuarios/:id`: Retrieve a user by ID.

