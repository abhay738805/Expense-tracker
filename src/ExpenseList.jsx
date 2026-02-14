import { useState, useEffect } from "react";
import Expenseitem from "./Expenseitem";

function ExpenseList({ expenses, onDelete }) {
  if (expenses.length === 0) {
    return <p className="no-expense"> no expenses yet </p>;
  }
  return (
    <div className="expense-list">
      {expenses.map((item) => (
        <Expenseitem key={item.id} expense={item} onDelete={onDelete} />
      ))}
    </div>
  );
}

export default ExpenseList;
