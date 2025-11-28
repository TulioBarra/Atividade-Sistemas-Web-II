let sales = [];
let nextId = 1;

module.exports = {
  create(data) {
    const newSale = {
      id: nextId++,
      eventId: data.eventId,
      user: data.user,
      quantity: data.quantity,
      status: data.status || "Em aberto"
    };

    sales.push(newSale);
    return newSale;
  },

  findAll() {
    return sales;
  },

  findOne(id) {
    return sales.find(s => s.id == id);
  },

  update(id, data) {
    const sale = sales.find(s => s.id == id);
    if (!sale) throw new Error("Sale not found");

    Object.assign(sale, data);
    return sale;
  },

  remove(id) {
    const index = sales.findIndex(s => s.id == id);
    if (index === -1) throw new Error("Sale not found");
    sales.splice(index, 1);
  }
};
