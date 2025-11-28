const EventsService = require("./events.service");

module.exports = {
  async create(req, res) {
    try {
      const event = await EventsService.create(req.body);
      return res.status(201).json(event);
    } catch (err) {
      return res.status(400).json({ error: err.message });
    }
  },

  async findAll(req, res) {
    const events = await EventsService.findAll();
    return res.json(events);
  },

  async findOne(req, res) {
    const event = await EventsService.findOne(req.params.id);
    if (!event) return res.status(404).json({ error: "Event not found" });
    return res.json(event);
  },

  async update(req, res) {
    try {
      const updated = await EventsService.update(req.params.id, req.body);
      return res.json(updated);
    } catch (err) {
      return res.status(400).json({ error: err.message });
    }
  },

  async remove(req, res) {
    try {
      await EventsService.remove(req.params.id);
      return res.status(204).send();
    } catch (err) {
      return res.status(400).json({ error: err.message });
    }
  }
};
