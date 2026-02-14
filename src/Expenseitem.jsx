function Expenseitem({ expense, onDelete }) {
  return (
    <div class="expense-item">
      <span>{expense.title}</span>
      <span>₹{expense.amount}</span>
      <button onClick={() => onDelete(expense.id)}>❌</button>

    </div>
  )
}

export default Expenseitem;
