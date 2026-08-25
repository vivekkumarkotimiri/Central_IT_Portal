# Central IT Portal

A centralized internal web portal for accessing multiple Node.js/Express applications running on the same Windows LAN server.

The portal provides a single entry point for IT applications hosted on:

`192.168.`xx.xx

## Applications

| Application                   | Port | URL                         |
| ----------------------------- | ---: | --------------------------- |
| IT Asset Maintenance Register | 3000 | `http://192.168.xx.xx:3000` |
| Stock Entry Register          | 3001 | `http://192.168.xx.xx:3001` |
| Central IT Portal             | 3007 | `http://192.168.xx.xx:3007` |

Additional applications can be added later.

---

## Project Structure

```text
CENTRAL_IT_PORTAL/
│
├── server.js
├── package.json
├── package-lock.json
│
└── public/
    ├── index.html
    ├── style.css
    └── script.js
```

---

## Requirements

Before running the project, install:

- Node.js
- npm
- Express
- PM2 (recommended for continuous operation)

Check Node.js:

```cmd
node -v
```

Check npm:

```cmd
npm -v
```

---

## Installation

Open Command Prompt or PowerShell inside the project folder.

Initialize the project if required:

```cmd
npm init -y
```

Install Express:

```cmd
npm install express
```

---

## Run the Portal Manually

Start the server:

```cmd
node server.js
```

The portal will be available at:

```text
http://localhost:3007
```

From another computer on the same LAN:

```text
http://192.168.xx.xx:3007
```

To stop the server:

```text
CTRL + C
```

---

# PM2 Setup

PM2 is recommended when the applications need to remain running without VS Code or an open Command Prompt window.

## Install PM2

Open Command Prompt as Administrator:

```cmd
npm install -g pm2
```

Check the installation:

```cmd
pm2 -v
```

---

## Start Applications with PM2

### IT Asset Maintenance Register

Navigate to its project folder:

```cmd
cd C:\path\to\IT_ASSET_MAINTENANCE_REGISTER
```

Start it:

```cmd
pm2 start server.js --name "IT Asset Maintenance"
```

### Stock Entry Register

```cmd
cd C:\path\to\STOCK_ENTRY_REGISTER
```

Start it:

```cmd
pm2 start server.js --name "Stock Entry Register"
```

### Central IT Portal

```cmd
cd C:\path\to\CENTRAL_IT_PORTAL
```

Start it:

```cmd
pm2 start server.js --name "Central IT Portal"
```

---

## View Running Applications

```cmd
pm2 list
```

Example:

```text
┌────┬─────────────────────────┬─────────┐
│ id │ name                    │ status  │
├────┼─────────────────────────┼─────────┤
│ 0  │ IT Asset Maintenance    │ online  │
│ 1  │ Stock Entry Register    │ online  │
│ 2  │ Central IT Portal       │ online  │
└────┴─────────────────────────┴─────────┘
```

---

# Automatic Restart After Code Changes

During development, PM2 can monitor the project files.

Start an application with:

```cmd
pm2 start server.js --name "Central IT Portal" --watch
```

Now the workflow is:

```text
Edit code in VS Code
        ↓
Save file
        ↓
PM2 detects the change
        ↓
Application automatically restarts
        ↓
New code becomes active
```

Therefore, you normally don't need to manually run:

```cmd
pm2 restart
```

---

# Important: Watch Mode

Watch mode should be used carefully.

If your application creates or modifies files inside the project directory, PM2 may detect those changes and restart the server unnecessarily.

For applications containing databases, uploads, logs, or generated files, it is better to configure PM2 to watch only the required source folders or ignore specific directories.

For example:

```cmd
pm2 start server.js --name "Central IT Portal" --watch --ignore-watch="node_modules data uploads logs"
```

Adjust the ignored folders according to your project structure.

---

# Start Applications Automatically After Windows Restart

Save the current PM2 configuration:

```cmd
pm2 save
```

Generate the Windows startup configuration:

```cmd
pm2 startup
```

PM2 will display a command.

Copy and execute the command displayed by PM2.

Then save the process list again:

```cmd
pm2 save
```

After this, PM2 can restore the configured applications when Windows starts.

---

# Useful PM2 Commands

### Show applications

```cmd
pm2 list
```

### Show application logs

```cmd
pm2 logs
```

### Show logs for one application

```cmd
pm2 logs "Central IT Portal"
```

### Restart an application manually

```cmd
pm2 restart "Central IT Portal"
```

### Stop an application

```cmd
pm2 stop "Central IT Portal"
```

### Start a stopped application

```cmd
pm2 start "Central IT Portal"
```

### Remove an application from PM2

```cmd
pm2 delete "Central IT Portal"
```

### Save PM2 configuration

```cmd
pm2 save
```

---

# Network Configuration

The Express server should listen on all network interfaces.

For example:

```javascript
app.listen(3007, "0.0.0.0", () => {
    console.log("Central IT Portal running on port 3007");
});
```

Similarly, the other applications should use:

```javascript
app.listen(3000, "0.0.0.0");
```

and:

```javascript
app.listen(3001, "0.0.0.0");
```

This allows computers on the LAN to access the applications using:

```text
192.168.70.14
```

---

# Central Portal Links

The Central IT Portal contains links to the other applications.

Example:

```html
<a href="http://192.168.xx.xx:3000">
    IT Asset Maintenance Register
</a>

<a href="http://192.168.xx.xx:3001">
    Stock Entry Register
</a>
```

The user only needs to remember the Central Portal:

```text
http://192.168.xx.xx:3007
```

From there, the other applications can be opened.

---

# Recommended Architecture

```text
                    LAN
                     │
             192.168.xx.xx
                     │
             ┌───────▼────────┐
             │   Windows PC   │
             │     PM2        │
             └───────┬────────┘
                     │
       ┌─────────────┼─────────────┐
       │             │             │
       ▼             ▼             ▼
    PORT 3000     PORT 3001     PORT 3007
       │             │             │
       ▼             ▼             ▼
 IT Asset        Stock Entry   Central IT
 Maintenance     Register      Portal
 Register
```

---

# Adding a New Application

When a new application is created, assign it a new port.

For example:

```text
Port 3002 → Gate Pass Register
Port 3003 → Printer Management
Port 3004 → Computer Inventory
Port 3005 → Purchase Register
Port 3006 → Service Register
```

Start the application with PM2:

```cmd
pm2 start server.js --name "Gate Pass Register"
```

Then add its link to the Central IT Portal.

Example:

```html
<a href="http://192.168.xx.xx:3002">
    Gate Pass Register
</a>
```

---

# Recommended Port Plan

| Port | Application                   |
| ---: | ----------------------------- |
| 3000 | IT Asset Maintenance Register |
| 3001 | Stock Entry Register          |
| 3002 | Gate Pass Register            |
| 3003 | Printer Management            |
| 3004 | Computer Inventory            |
| 3005 | Purchase Register             |
| 3006 | Future Application            |
| 3007 | Central IT Portal             |

---

# Troubleshooting

## Portal is not opening

Check whether PM2 is running:

```cmd
pm2 list
```

Check the logs:

```cmd
pm2 logs "Central IT Portal"
```

Check whether port 3007 is listening:

```cmd
netstat -ano | findstr :3007
```

---

## Other computers cannot access the portal

Check the Windows Firewall.

The required Node.js application ports may need to be allowed through the Windows Firewall.

For this setup, the important ports include:

```text
3000
3001
3002
3003
3004
3005
3006
3007
```

Only open the ports that are actually required on your trusted LAN.

---

## Application stopped

Check:

```cmd
pm2 list
```

If necessary:

```cmd
pm2 restart "Application Name"
```

Check the reason:

```cmd
pm2 logs "Application Name"
```

---

# Development Workflow

During development:

```text
1. Open VS Code
        ↓
2. Edit application
        ↓
3. Save changes
        ↓
4. PM2 Watch detects changes
        ↓
5. Application automatically restarts
        ↓
6. Refresh browser
        ↓
7. Changes appear
```

VS Code does **not** need to remain open for the application to keep running.

---

# Production Workflow

Once development is finished:

```text
Windows starts
      ↓
PM2 starts
      ↓
Applications start automatically
      ↓
Users access Central IT Portal
      ↓
http://192.168.xx.xx:3007
```

The hosting computer must remain powered on and connected to the LAN.

---

# Future Improvements

The Central IT Portal can later be expanded with:

- Application login
- User roles
- Admin panel
- Application categories
- Application icons
- Online/offline monitoring
- Server status
- CPU and RAM monitoring
- Application uptime
- Automatic port detection
- Centralized application configuration
- Backup management
- Database status
- Maintenance notifications
- Dark/light theme
- Application access permissions

---

## Main Portal

**Central IT Portal:**

```text
http://192.168.xx.xx:3007
```

**Purpose:** Provide a single centralized entry point for all internal IT applications hosted on the LAN server.
