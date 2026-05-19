package com.horizon.banking.repository;

import com.horizon.banking.model.BankAccount;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.data.jpa.repository.Query;
import org.springframework.stereotype.Repository;

import java.math.BigDecimal;
import java.util.List;
import java.util.Optional;

@Repository
public interface BankAccountRepository extends JpaRepository<BankAccount, Long> {
    List<BankAccount> findByUserIdAndIsActiveTrue(Long userId);

    Optional<BankAccount> findByAccountNumber(String accountNumber);

    boolean existsByAccountNumber(String accountNumber);

    @Query("SELECT SUM(b.currentBalance) FROM BankAccount b WHERE b.user.id = :userId AND b.isActive = true")
    BigDecimal sumBalanceByUserId(Long userId);
}