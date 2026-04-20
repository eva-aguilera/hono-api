import { Hono } from "hono";
import { serve } from "@hono/node-server";

// Definición del tipo para las transacciones
type Transaction = {
  id: number
  description: string
  amount: number
  type: 'income' | 'expense'
}

// Datos de ejemplo (Base de datos temporal en memoria)
let transactions: Transaction[] = [
  { id: 1, description: "Salary", amount: 1000, type: 'income' },
  { id: 2, description: "Build a REST API", amount: 500, type: 'expense' },
];

const app = new Hono();

// Ruta GET para obtener la lista de transacciones
app.get("/transactions", (c) => {
  return c.json(transactions);
});

app.get("/transactions/:id", (c) => {
  const id = parseInt(c.req.param("id"));
  const transaction = transactions.find((t) => t.id === id);

  if (!transaction) {
    return c.json({ error: "Transaction not found" }, 404);
  }

  return c.json(transaction);
});

app.post("/transactions", async (c) => {
  const body = await c.req.json();

  const newTransaction: Transaction = {
    id: transactions.length + 1,
    description: body.description,
    amount: body.amount,
    type: body.type,
  };

  transactions.push(newTransaction);
  return c.json(newTransaction, 201);
});

app.put("/transactions/:id", async (c) => {
  const id = parseInt(c.req.param("id"));
  const body = await c.req.json();
  const transactionIndex = transactions.findIndex((t) => t.id === id);

  if (transactionIndex === -1) {
    return c.json({ error: "Transaction not found" }, 404);
  }

  const updatedTransaction: Transaction = {
    ...transactions[transactionIndex],
    description: body.description ?? transactions[transactionIndex].description,
    amount: body.amount ?? transactions[transactionIndex].amount,
    type: body.type ?? transactions[transactionIndex].type,
  };

  transactions[transactionIndex] = updatedTransaction;
  return c.json(updatedTransaction);
});

app.delete("/transactions/:id", (c) => {
  const id = parseInt(c.req.param("id"));
  const transactionIndex = transactions.findIndex((t) => t.id === id);

  if (transactionIndex === -1) {
    return c.json({ error: "Transaction not found" }, 404);
  }

  transactions.splice(transactionIndex, 1);
  return c.json({ message: "Transaction deleted" });
});



// Configuración del servidor en el puerto 3000
serve({ fetch: app.fetch, port: 3000 }, () => {
  console.log("Server is running on http://localhost:3000");
});