# FoodExpress – Food Ordering DevOps Project

**Student:** Arul Prakash M  
**Register number:** URK24CS9043

## Overview
Compare a single-file monolithic food ordering prototype with eight independently running Node.js services and an API Gateway.

## Run
Open `monolithic/FoodExpress.html` in a browser. For microservices, install Node.js 18+ and run:

```sh
cd microservices
npm install
npm start
```
On Windows PowerShell use `npm.cmd` if scripts are blocked. Open http://localhost:3000. Demo manager key: `demo-manager`.

## Documentation
- [Problem statement](documentation/problem-statement.md)
- [API Gateway and practices](documentation/api-gateway-and-practices.md)
- [Architecture comparison](documentation/architecture-comparison.md)

## Diagrams
![DevOps workflow](diagrams/devops-workflow.png)
![Monolithic architecture](diagrams/monolithic-architecture.png)
![Microservices architecture](diagrams/microservices-architecture.png)

## Limitations
Educational prototype: simulated payments, manual delivery updates, local storage in the monolith and JSON files in stateful services. Production security and automated deployment are not implemented. Startup was demonstrated; complete functional testing remains pending.
