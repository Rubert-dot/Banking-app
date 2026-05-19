package com.horizon.banking.model;

import jakarta.persistence.*;
import lombok.*;
import java.math.BigDecimal;
import java.time.LocalDateTime;

@Entity
@Table(name = "transactions")
@Data
@Builder
@NoArgsConstructor
@AllArgsConstructor
public class Transaction {
    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;
    @Column(nullable = false) private String name;
    @Column(nullable = false, precision = 15, scale = 2) private BigDecimal amount;
    @Enumerated(EnumType.STRING) private TransactionType type;
    @Enumerated(EnumType.STRING) private TransactionStatus status;
    private String category;
    private String paymentChannel;
    private String description;
    private String razorpayOrderId;
    private String razorpayPaymentId;
    private String senderAccountNumber;
    private String receiverAccountNumber;
    private boolean pending = false;
    @ManyToOne(fetch = FetchType.LAZY)
    @JoinColumn(name = "bank_account_id", nullable = false)
    private BankAccount bankAccount;
    @Column(updatable = false) private LocalDateTime createdAt;
    @PrePersist protected void onCreate() { createdAt = LocalDateTime.now(); }
    public enum TransactionType { CREDIT, DEBIT, TRANSFER }
    public enum TransactionStatus { PENDING, SUCCESS, FAILED, PROCESSING }
}