package com.chandu.expensetracker.service;

import java.util.List;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;

import com.chandu.expensetracker.model.ExpenseTracker;
import com.chandu.expensetracker.repo.ExpenseTrackerRepo;

//Implementing Business logics in Service Layer 
@Service
public class ExpenseTrackerServiceImpl implements ExpenseTrackerService {

	@Autowired
	ExpenseTrackerRepo expenseTrackerRepo;

	@Override
	public ExpenseTracker createExpense(ExpenseTracker expenseTracker) {
		return expenseTrackerRepo.save(expenseTracker);// Insertion
	}

	@Override
	public List<ExpenseTracker> getAllExpenses() {
		return expenseTrackerRepo.findAll();// Reading all the rows
	}

	@Override
	public ExpenseTracker getExpense(Long expenseId) {
		return expenseTrackerRepo.findById(expenseId).get();// Read the Expense Based on ID
	}

	@Override
	public List<ExpenseTracker> getExpense(String category) {
		return expenseTrackerRepo.findByCategory(category);
	}

	@Override
	public ExpenseTracker updateExpense(ExpenseTracker expenseTracker, Long expenseId) {

		ExpenseTracker dbExpenseTracker = getExpense(expenseId);

		dbExpenseTracker.setAmount(expenseTracker.getAmount());
		dbExpenseTracker.setCategory(expenseTracker.getCategory());
		dbExpenseTracker.setDescription(expenseTracker.getDescription());
		dbExpenseTracker.setExpenseDate(expenseTracker.getExpenseDate());
		dbExpenseTracker.setLocation(expenseTracker.getLocation());
		dbExpenseTracker.setMerchantName(expenseTracker.getMerchantName());
		dbExpenseTracker.setPaymentMode(expenseTracker.getPaymentMode());
		dbExpenseTracker.setTitle(expenseTracker.getTitle());

		return expenseTrackerRepo.save(dbExpenseTracker);
	}

	@Override
	public void deleteExpense(Long expenseId) {
		expenseTrackerRepo.deleteById(expenseId);
	}

}
