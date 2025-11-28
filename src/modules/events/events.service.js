let events = [];
let nextId = 1;

module.exports = {
  create(data) {
    const newEvent = {
      id: nextId++,
      type: data.type,
      description: data.description,
      datetime: data.datetime,
      salesStart: data.salesStart,
      salesEnd: data.salesEnd,
      price: data.price
    };

    events.push(newEvent);
    return newEvent;
  },

  findAll() {
    return events;
  },

  findOne(id) {
    return events.find(e => e.id == id);
  },

  update(id, data) {
    const event = events.find(e => e.id == id);
    if (!event) throw new Error("Event not found");

    Object.assign(event, data);
    return event;
  },

  remove(id) {
    const index = events.findIndex(e => e.id == id);
    if (index === -1) throw new Error("Event not found");
    events.splice(index, 1);
  }
};
