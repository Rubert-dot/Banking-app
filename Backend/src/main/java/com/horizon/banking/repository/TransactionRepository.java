package com.horizon.banking.repository;

import com.horizon.banking.model.Transaction;
import org.springframework.data.domain.Page;
import org.springframework.data.domain.Pageable;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.data.jpa.repository.Query;
import org.springframework.stereotype.Repository;

import java.util.List;

@Repository
public interface TransactionRepository extends JpaRepository<Transaction, Long> {
    List<Transaction> findByBankAccountIdOrderByCreatedAtDesc(Long bankAccountId);

    Page<Transaction> findByBankAccountIdOrderByCreatedAtDesc(Long bankAccountId, Pageable pageable);

    @Query("SELECT t FROM Transaction t WHERE t.bankAccount.user.id = :userId ORDER BY t.createdAt DESC")
    List<Transaction> findAllByUserId(Long userId);

    @Query("SELECT t FROM Transaction t WHERE t.bankAccount.user.id = :userId ORDER BY t.createdAt DESC")
    Page<Transaction> findAllByUserId(Long userId, Pageable pageable);
}
