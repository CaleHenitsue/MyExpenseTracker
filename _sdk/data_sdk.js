// Mock data_sdk.js using localStorage
window.dataSdk = {
  async init(handler) {
    this.handler = handler;
    this.loadData();
    return { isOk: true };
  },
  loadData() {
    const data = JSON.parse(localStorage.getItem("expenses") || "[]");
    // Ensure each expense has a __backendId
    data.forEach((item, index) => {
      if (!item.__backendId) item.__backendId = index.toString();
    });
    if (this.handler && this.handler.onDataChanged) {
      this.handler.onDataChanged(data);
    }
    return data;
  },
  async create(newExpense) {
    try {
      if (
        !newExpense ||
        isNaN(newExpense.amount) ||
        !newExpense.description ||
        !newExpense.category ||
        !newExpense.date
      ) {
        throw new Error("Invalid expense data");
      }
      const data = this.loadData();
      if (data.length >= 999) {
        throw new Error("Maximum limit of 999 expenses reached");
      }
      const expense = {
        __backendId: Date.now().toString(), // Override id with __backendId
        amount: parseFloat(newExpense.amount),
        description: newExpense.description,
        category: newExpense.category,
        date: newExpense.date,
        createdAt: new Date().toISOString(),
      };
      data.push(expense);
      localStorage.setItem("expenses", JSON.stringify(data));
      if (this.handler && this.handler.onDataChanged) {
        this.handler.onDataChanged(data);
      }
      return { isOk: true };
    } catch (e) {
      console.error("Data SDK Error:", e.message);
      return { isOk: false };
    }
  },
  async delete(expenseToDelete) {
    try {
      let data = this.loadData();
      console.log("Before delete:", data);
      data = data.filter(
        (expense) => expense.__backendId !== expenseToDelete.__backendId
      );

      localStorage.setItem("expenses", JSON.stringify(data));
      if (this.handler && this.handler.onDataChanged) {
        this.handler.onDataChanged(data);
      }
      return { isOk: true };
    } catch (e) {
      console.error("Data SDK Error:", e.message);
      return { isOk: false };
    }
  },
};
