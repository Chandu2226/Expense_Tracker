package com.chandu.expensetracker.service;

import java.util.List;

import com.chandu.expensetracker.model.ExpenseTracker;

//interface tells What to do --> Declaration 
public interface ExpenseTrackerService {

	// Create a Expense
	public abstract ExpenseTracker createExpense(ExpenseTracker expenseTracker);

	// Read the All Expenses
	public abstract List<ExpenseTracker> getAllExpenses();

	// Read the Expense by ID
	public abstract ExpenseTracker getExpense(Long expenseId);

	// Read the Expense by category
	public abstract List<ExpenseTracker> getExpense(String category);

	// Update Expense
	public abstract ExpenseTracker updateExpense(ExpenseTracker expenseTracker,Long expenseId);

	// Delete Expense
	public abstract void deleteExpense(Long expenseId);

}
