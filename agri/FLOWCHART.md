# Flowcharts

## Website
```mermaid
flowchart TD
  A[Open website] --> B{Choose section}
  B --> C[Crop prediction] --> C1[Enter district, temp, rain] --> C2[Blend with past weather] --> C3[Score crops] --> C4[Show top 3]
  B --> D[Machines and fertilizers] --> D1[Enter quantity] --> D2{Rent or buy} --> D3[Save order and total]
  B --> E[Schemes] --> E1[Search] --> E2[Open official portal]
  B --> F[Market] --> F1[Pick crop and market] --> F2[Enter offer] --> F3{Offer vs local price} --> F4[Good, fair or low]
```

## Planned backend (not built yet)
```mermaid
flowchart LR
  UI[HTML/CSS/JS] --> API[Java REST API]
  API --> DB[(DBMS: MySQL)]
  API --> ML[C program: crop scoring]
  OS[OS concepts: threads, scheduled price updates, file handling] --- API
```
