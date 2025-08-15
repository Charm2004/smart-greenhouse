# 🌱 Smart Greenhouse Monitoring & Automation

## Overview
A full-stack IoT project that monitors and controls greenhouse parameters using ESP32, AWS IoT Core, Node.js, and Angular.

## Features
- Real-time monitoring (temperature, humidity, soil moisture, light)
- Automation rules (irrigation, fans, lights)
- Manual control from Angular dashboard
- Alerts via AWS SNS
- Secure JWT authentication

## Architecture
![Architecture Diagram](docs/architecture.png)

## Tech Stack
- **Hardware**: ESP32 + DHT22 + Soil Moisture Sensor + LDR + Relay
- **Embedded**: Arduino C++
- **Cloud**: AWS IoT Core, DynamoDB, Lambda, SNS
- **Backend**: Node.js, Express, JWT Auth
- **Frontend**: Angular, ngx-charts

## Setup Instructions
1. Configure AWS IoT Core and create Thing certificates
2. Flash ESP32 firmware with your credentials
3. Deploy backend and frontend
4. Enjoy real-time control and monitoring!

## License
MIT


---

## Architecture Diagram

```mermaid
flowchart LR
  ESP32[ESP32 Sensors & Relays] -- MQTT --> AWSIOT[AWS IoT Core]
  AWSIOT -->|Rule| DDB[(DynamoDB)]
  AWSIOT -->|Invoke| LBD[Lambda Automation]
  LBD --> SNS[(SNS Alerts)]
  FE[Angular App] <-- REST --> BE[Express API]
  BE <-- Query --> DDB
  BE -- MQTT Publish --> AWSIOT
```

## Frontend Component Diagram

```mermaid
graph TD
  App[AppComponent]
  App --> Dashboard[DashboardComponent]
  App --> Controls[ControlsComponent]
  App --> Login[LoginComponent]
  Dashboard --> ApiSvc[ApiService]
  Controls --> ApiSvc
  Login --> ApiSvc
```


## Docker
Build & run with Docker Compose:

```
docker compose up --build
```

Set env vars: `IOT_ENDPOINT`, `AWS_REGION`, `JWT_SECRET`.
