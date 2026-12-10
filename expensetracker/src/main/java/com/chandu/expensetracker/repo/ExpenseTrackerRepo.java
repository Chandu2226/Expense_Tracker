package com.chandu.expensetracker.repo;

import java.util.List;

import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;

import com.chandu.expensetracker.model.ExpenseTracker;

@Repository
public interface ExpenseTrackerRepo extends JpaRepository<ExpenseTracker, Long> {

	public abstract List<ExpenseTracker> findByCategory(String category);

}
