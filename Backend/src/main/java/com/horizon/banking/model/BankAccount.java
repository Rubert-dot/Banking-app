package com.horizon.banking.model;

import jakarta.persistence.*;
import lombok.*;
import java.math.BigDecimal;
import java.time.LocalDateTime;
import java.util.List;

@Entity
@Table(name = "bank_accounts")
@Data
@Builder
@NoArgsConstructor
@AllArgsConstructor
public class BankAccount {
    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;
    @Column(nullable = false, unique = true) private String accountNumber;
    @Column(nullable = false) private String accountName;
    @Column(nullable = false) private String bankName;
    @Enumerated(EnumType.STRING) private AccountType accountType;
    @Column(nullable = false, precision = 15, scale = 2) private BigDecimal currentBalance;
    @Column(precision = 15, scale = 2) private BigDecimal availableBalance;
    private String ifscCode;
    private String branchName;
    private String accountMask;
    private boolean isActive = true;
    @ManyToOne(fetch = FetchType.LAZY)
    @JoinColumn(name = "user_id", nullable = false)
    private User user;
    @OneToMany(mappedBy = "bankAccount", cascade = CascadeType.ALL, fetch = FetchType.LAZY)
    private List<Transaction> transactions;
    @Column(updatable = false) private LocalDateTime createdAt;
    @PrePersist protected void onCreate() { createdAt = LocalDateTime.now(); }
    public enum AccountType { SAVINGS, CURRENT, SALARY, FIXED_DEPOSIT }
}