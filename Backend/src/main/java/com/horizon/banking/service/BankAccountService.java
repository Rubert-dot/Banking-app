
package com.horizon.banking.service;

import com.horizon.banking.dto.BankDTOs.*;
import com.horizon.banking.model.BankAccount;
import com.horizon.banking.model.Transaction;
import com.horizon.banking.model.User;
import com.horizon.banking.repository.BankAccountRepository;
import com.horizon.banking.repository.TransactionRepository;
import lombok.RequiredArgsConstructor;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import java.math.BigDecimal;
import java.util.List;
import java.util.Random;
import java.util.stream.Collectors;

@Service
@RequiredArgsConstructor
public class BankAccountService {

    private final BankAccountRepository bankAccountRepository;
    private final TransactionRepository transactionRepository;

    public BankAccountResponse addBankAccount(User user, BankAccountRequest request) {
        BankAccount account = BankAccount.builder()
                .accountNumber(generateAccountNumber())
                .accountName(request.getAccountName())
                .bankName(request.getBankName())
                .accountType(request.getAccountType())
                .currentBalance(BigDecimal.ZERO)
                .availableBalance(BigDecimal.ZERO)
                .ifscCode(request.getIfscCode())
                .branchName(request.getBranchName())
                .accountMask(generateMask())
                .user(user)
                .build();

        BankAccount saved = bankAccountRepository.save(account);
        return mapToResponse(saved);
    }

    public AccountsSummaryResponse getAccountsSummary(Long userId) {
        List<BankAccount> accounts = bankAccountRepository.findByUserIdAndIsActiveTrue(userId);
        BigDecimal total = accounts.stream()
                .map(BankAccount::getCurrentBalance)
                .reduce(BigDecimal.ZERO, BigDecimal::add);

        List<BankAccountResponse> accountResponses = accounts.stream()
                .map(this::mapToResponse)
                .collect(Collectors.toList());

        return AccountsSummaryResponse.builder()
                .totalBanks(accounts.size())
                .totalCurrentBalance(total)
                .totalAvailableBalance(total)
                .accounts(accountResponses)
                .build();
    }

    public List<BankAccountResponse> getUserAccounts(Long userId) {
        return bankAccountRepository.findByUserIdAndIsActiveTrue(userId)
                .stream().map(this::mapToResponse).collect(Collectors.toList());
    }

    @Transactional
    public TransactionResponse transferFunds(User user, TransferRequest request) {
        BankAccount senderAccount = bankAccountRepository.findById(request.getSenderBankAccountId())
                .orElseThrow(() -> new RuntimeException("Sender account not found"));

        if (!senderAccount.getUser().getId().equals(user.getId())) {
            throw new RuntimeException("Unauthorized: Account does not belong to user");
        }

        if (senderAccount.getCurrentBalance().compareTo(request.getAmount()) < 0) {
            throw new RuntimeException("Insufficient balance");
        }

        BankAccount receiverAccount = bankAccountRepository
                .findByAccountNumber(request.getReceiverAccountNumber())
                .orElseThrow(() -> new RuntimeException("Receiver account not found"));

        // Deduct from sender
        senderAccount.setCurrentBalance(senderAccount.getCurrentBalance().subtract(request.getAmount()));
        senderAccount.setAvailableBalance(senderAccount.getCurrentBalance());
        bankAccountRepository.save(senderAccount);

        // Add to receiver
        receiverAccount.setCurrentBalance(receiverAccount.getCurrentBalance().add(request.getAmount()));
        receiverAccount.setAvailableBalance(receiverAccount.getCurrentBalance());
        bankAccountRepository.save(receiverAccount);

        // Create debit transaction for sender
        Transaction transaction = Transaction.builder()
                .name("Transfer to " + request.getReceiverAccountNumber())
                .amount(request.getAmount())
                .type(Transaction.TransactionType.DEBIT)
                .status(Transaction.TransactionStatus.SUCCESS)
                .category("Transfer")
                .paymentChannel("online")
                .description(request.getDescription())
                .senderAccountNumber(senderAccount.getAccountNumber())
                .receiverAccountNumber(request.getReceiverAccountNumber())
                .bankAccount(senderAccount)
                .build();

        Transaction saved = transactionRepository.save(transaction);

        // Create credit transaction for receiver
        Transaction creditTx = Transaction.builder()
                .name("Transfer from " + senderAccount.getAccountNumber())
                .amount(request.getAmount())
                .type(Transaction.TransactionType.CREDIT)
                .status(Transaction.TransactionStatus.SUCCESS)
                .category("Transfer")
                .paymentChannel("online")
                .description(request.getDescription())
                .senderAccountNumber(senderAccount.getAccountNumber())
                .receiverAccountNumber(request.getReceiverAccountNumber())
                .bankAccount(receiverAccount)
                .build();

        transactionRepository.save(creditTx);

        return mapTransactionToResponse(saved);
    }

    public List<TransactionResponse> getTransactions(Long userId) {
        return transactionRepository.findAllByUserId(userId)
                .stream().map(this::mapTransactionToResponse).collect(Collectors.toList());
    }

    public List<TransactionResponse> getAccountTransactions(Long accountId) {
        return transactionRepository.findByBankAccountIdOrderByCreatedAtDesc(accountId)
                .stream().map(this::mapTransactionToResponse).collect(Collectors.toList());
    }

    // ===================== MAPPERS =====================
    private BankAccountResponse mapToResponse(BankAccount account) {
        return BankAccountResponse.builder()
                .id(account.getId())
                .accountNumber(account.getAccountNumber())
                .accountName(account.getAccountName())
                .bankName(account.getBankName())
                .accountType(account.getAccountType().name())
                .currentBalance(account.getCurrentBalance())
                .availableBalance(account.getAvailableBalance())
                .ifscCode(account.getIfscCode())
                .branchName(account.getBranchName())
                .accountMask(account.getAccountMask())
                .createdAt(account.getCreatedAt())
                .build();
    }

    public TransactionResponse mapTransactionToResponse(Transaction t) {
        return TransactionResponse.builder()
                .id(t.getId())
                .name(t.getName())
                .amount(t.getAmount())
                .type(t.getType().name())
                .status(t.getStatus().name())
                .category(t.getCategory())
                .paymentChannel(t.getPaymentChannel())
                .description(t.getDescription())
                .pending(t.isPending())
                .senderAccountNumber(t.getSenderAccountNumber())
                .receiverAccountNumber(t.getReceiverAccountNumber())
                .createdAt(t.getCreatedAt())
                .build();
    }

    // ===================== HELPERS =====================
    private String generateAccountNumber() {
        Random rand = new Random();
        StringBuilder sb = new StringBuilder();
        for (int i = 0; i < 16; i++) sb.append(rand.nextInt(10));
        String num = sb.toString();
        while (bankAccountRepository.existsByAccountNumber(num)) {
            sb = new StringBuilder();
            for (int i = 0; i < 16; i++) sb.append(rand.nextInt(10));
            num = sb.toString();
        }
        return num;
    }

    private String generateMask() {
        Random rand = new Random();
        StringBuilder sb = new StringBuilder();
        for (int i = 0; i < 4; i++) sb.append(rand.nextInt(10));
        return sb.toString();
    }
}
