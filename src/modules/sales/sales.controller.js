const SalesService = require("./sales.service");

module.exports = {
  async create(req, res) {
    try {
      const sale = await SalesService.create(req.body);
      return res.status(201).json(sale);
    } catch (err) {
      return res.status(400).json({ error: err.message });
    }
  },

  async findAll(req, res) {
    const sales = await SalesService.findAll();
    return res.json(sales);
  },

  async findOne(req, res) {
    const sale = await SalesService.findOne(req.params.id);
    if (!sale) return res.status(404).json({ error: "Sale not found" });
    return res.json(sale);
  },

  async update(req, res) {
    try {
      const updated = await SalesService.update(req.params.id, req.body);
      return res.json(updated);
    } catch (err) {
      return res.status(400).json({ error: err.message });
    }
  },

  async remove(req, res) {
    try {
      await SalesService.remove(req.params.id);
      return res.status(204).send();
    } catch (err) {
      return res.status(400).json({ error: err.message });
    }
  }
};
