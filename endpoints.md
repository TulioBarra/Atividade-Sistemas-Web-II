# Endpoints - Sales Microservice

Base URL: `http://localhost:4000`

## Events
- `POST /events` - create event
  - body: `{ description, type, date, startSales, endSales, price }`
- `GET /events` - list all events
- `GET /events/:id` - get event by id
- `PUT /events/:id` - update event
- `DELETE /events/:id` - delete event

## Sales
- `POST /sales` - create sale
  - body: `{ user_id, event_id, saleStatus (optional), quantity (optional) }`
- `GET /sales` - list sales
- `GET /sales/:id` - get sale by id
- `PUT /sales/:id` - update sale (e.g., change status)
- `DELETE /sales/:id` - delete sale
