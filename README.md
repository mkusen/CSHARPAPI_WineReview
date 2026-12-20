# WineReview

Aplikacija za ocjenjivanje vina (wine rating application): an ASP.NET Core REST API with a React frontend for managing wines, reviewers, tasting events and event places.

## Tech stack

- **Backend:** .NET 8, ASP.NET Core Web API, Entity Framework Core 8 (SQL Server), AutoMapper
- **Frontend:** React + Vite (`Frontend/`)
- **Database:** SQL Server (`DB/db.sql` schema, `DB/data.sql` sample data, `DB/ERA.png` diagram)

## Project structure

| Path | Description |
|---|---|
| `Controllers/` | API controllers (Wine, Reviewer, EventPlaces, Tasting, WineReview, Ciklicna) |
| `Models/`, `Models/DTO/` | Entities and read/insert-update DTOs |
| `Data/WineReviewContext.cs` | EF Core DbContext |
| `Mapping/` | AutoMapper profile |
| `Frontend/` | React SPA (pages, services, components) |
| `DB/` | SQL scripts and ER diagram |

## Getting started

### Prerequisites
.NET 8 SDK, SQL Server, Node.js 18+.

### Backend
1. Create the database by running `DB/db.sql`, optionally followed by `DB/data.sql`.
2. Adjust the `WineReviewContext` connection string in `appsettings.json`
   (default: `Server=localhost;Database=wine_review;Trusted_Connection=True;TrustServerCertificate=True`).
3. Run:
   ```bash
   dotnet run
   ```
   The API is served under `https://localhost:7096/api/v1`.

### Frontend
```bash
cd Frontend
npm install
npm run dev
```
The API base URL is configured in `Frontend/src/constants.js` (`BACKEND_URL`).

## API overview

Base route: `api/v1/[controller]`. Each resource (`Wine`, `Reviewer`, `EventPlaces`, `Tasting`) supports:

| Method | Route | Purpose |
|---|---|---|
| GET | `/` | List all |
| GET | `/{id}` | Get by id |
| POST | `/` | Create |
| PUT | `/{id}` | Update |
| DELETE | `/{id}` | Delete |

Wine additionally exposes `GET /getPages/{page}` (paged search) and `PUT /setPicture/{id}` (upload picture).
Requests can be tried with `CSHARPAPI_WineReview.http`.

## Notes

- CORS currently allows any origin, method and header.
- Production builds serve the frontend from `wwwroot` with a fallback to `index.html`.
- See also `WEBUI_SETUP.md` and `RESPONSIVE_DESIGN_UPDATES.md`.

![GitHub Stats](https://github-readme-stats.vercel.app/api?username=mkusen&theme=radical)

![Top Langs](https://github-readme-stats.vercel.app/api/top-langs/?username=mkusen&theme=tokyonight)
