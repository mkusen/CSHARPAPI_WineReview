# Wine Review Web UI - Setup & Running Guide

## Overview
Your Wine Review application has a **fully functional React-based web UI** that is already built and integrated with your ASP.NET Core backend.

## Application Architecture

### Frontend (React)
- **Location**: `Frontend/` directory
- **Build Tool**: Vite
- **Framework**: React 18.3.1 + React Bootstrap
- **Status**: ✅ Built and deployed to `wwwroot/`

### Backend (ASP.NET Core)
- **Framework**: .NET 8.0
- **API Server**: Running on `https://localhost:7030` (or configured port)
- **Static File Serving**: Configured to serve React app from `wwwroot/`

### Database
- **Type**: SQL Server
- **Context**: WineReviewContext (Entity Framework Core 8.0.8)
- **Configuration**: Defined in `appsettings.json`

## Available Features

The React UI provides complete CRUD management for:
- **🍷 Wines** - Add, view, update wines
- **👤 Reviewers** - Manage reviewer profiles
- **📍 Event Places** - Manage event locations
- **🍾 Tastings** - Track and manage wine tastings

Each section includes:
- List view (GetAll)
- Detail view (GetById)
- Add form (Add)
- Edit form (Update)
- Responsive Bootstrap design
- Image uploads for wines

## How to Run

### Option 1: Run from Visual Studio
1. Open the solution in Visual Studio
2. Set **CSHARPAPI_WineReview** as the startup project
3. Press **F5** to build and run
4. The app will launch at `https://localhost:7030` (or your configured port)
5. The React UI will automatically load in your browser

### Option 2: Run from Command Line
```bash
cd C:\Users\mario\source\repos\CSHARPAPI_WineReview
dotnet build
dotnet run
```

Then open your browser to `https://localhost:7030`

## Configuration

### API Base URL
The React app connects to the API via axios. Configure the API endpoint in:
- `Frontend/src/services/` - Service files

Default configuration:
- API Base: `https://localhost:7030/api/`
- CORS: Enabled for all origins

### Database Connection
By default, `appsettings.json` and `appsettings.Development.json` connect to the `wine_review` database on the local SQL Server instance using Windows authentication:
```json
"ConnectionStrings": {
  "WineReviewContext": "Server=localhost;Database=wine_review;Trusted_Connection=True;TrustServerCertificate=True"
}
```
Ensure the database exists and the Windows account running the application has access. Override the connection string for other environments as needed.

## Development

### For Frontend Development
If you want to modify the React UI:
1. Install Node.js from https://nodejs.org/
2. From the project root, run `npm install --prefix Frontend` to restore dependencies
3. Run `npm run dev` from the project root for the development server with hot reload.
   To listen on your network, use `npm run dev -- --host 0.0.0.0`.
4. Run `npm --prefix Frontend run build` to rebuild for production

### For Backend Development
Modify the ASP.NET Core controllers in `Controllers/`:
- `CiklicnaController.cs`
- `EventPlacesController.cs`
- `ReviewerController.cs`
- `TastingController.cs`
- `WineController.cs`
- `WineReviewController.cs`

## Troubleshooting

### "Cannot connect to database"
- Verify SQL Server is running
- Check connection string in `appsettings.json`
- Ensure database exists and migrations have run

### "API endpoints not responding"
- Verify backend is running (check console for startup messages)
- Check if port is correct (default: 7030)
- Verify CORS policy is enabled (it is by default)

### "UI not loading"
- Clear browser cache (Ctrl+Shift+Delete)
- Verify backend is serving static files (check `wwwroot/` has files)
- Check browser console for errors (F12 → Console tab)

## Security Status
✅ All NuGet packages verified for CVEs
✅ Latest secure versions deployed:
- Newtonsoft.Json 13.0.4
- AutoMapper 17.0.0
- Microsoft.EntityFrameworkCore 8.0.8
- Swashbuckle.AspNetCore 6.7.1

## Next Steps
1. ✅ Verify UI loads at `https://localhost:7030`
2. ✅ Test CRUD operations for each feature
3. ✅ Customize styling/branding as needed
4. ✅ Add any additional features or API endpoints

Your web UI is ready to use! 🎉
