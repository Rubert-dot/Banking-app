package com.horizon.banking.controller;

import com.horizon.banking.dto.BankDTOs.*;
import com.horizon.banking.model.User;
import com.horizon.banking.service.AuthService;
import com.horizon.banking.service.BankAccountService;
import jakarta.validation.Valid;
import lombok.RequiredArgsConstructor;
import org.springframework.http.ResponseEntity;
import org.springframework.security.core.Authentication;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequestMapping("/api/banks")
@RequiredArgsConstructor
public class BankAccountController {

    private final BankAccountService bankAccountService;
    private final AuthService authService;

    @PostMapping
    public ResponseEntity<ApiResponse<BankAccountResponse>> addBankAccount(
            @Valid @RequestBody BankAccountRequest request,
            Authentication auth) {
        User user = authService.getCurrentUser(auth.getName());
        BankAccountResponse response = bankAccountService.addBankAccount(user, request);
        return ResponseEntity.ok(ApiResponse.success(response, "Bank account added successfully"));
    }

    @GetMapping("/summary")
    public ResponseEntity<ApiResponse<AccountsSummaryResponse>> getAccountsSummary(Authentication auth) {
        User user = authService.getCurrentUser(auth.getName());
        AccountsSummaryResponse response = bankAccountService.getAccountsSummary(user.getId());
        return ResponseEntity.ok(ApiResponse.success(response, "Accounts fetched successfully"));
    }

    @GetMapping
    public ResponseEntity<ApiResponse<List<BankAccountResponse>>> getUserAccounts(Authentication auth) {
        User user = authService.getCurrentUser(auth.getName());
        List<BankAccountResponse> accounts = bankAccountService.getUserAccounts(user.getId());
        return ResponseEntity.ok(ApiResponse.success(accounts, "Accounts fetched successfully"));
    }

    @PostMapping("/transfer")
    public ResponseEntity<ApiResponse<TransactionResponse>> transferFunds(
            @Valid @RequestBody TransferRequest request,
            Authentication auth) {
        User user = authService.getCurrentUser(auth.getName());
        TransactionResponse response = bankAccountService.transferFunds(user, request);
        return ResponseEntity.ok(ApiResponse.success(response, "Transfer successful"));
    }

    @GetMapping("/transactions")
    public ResponseEntity<ApiResponse<List<TransactionResponse>>> getAllTransactions(Authentication auth) {
        User user = authService.getCurrentUser(auth.getName());
        List<TransactionResponse> transactions = bankAccountService.getTransactions(user.getId());
        return ResponseEntity.ok(ApiResponse.success(transactions, "Transactions fetched successfully"));
    }

    @GetMapping("/{accountId}/transactions")
    public ResponseEntity<ApiResponse<List<TransactionResponse>>> getAccountTransactions(
            @PathVariable Long accountId,
            Authentication auth) {
        List<TransactionResponse> transactions = bankAccountService.getAccountTransactions(accountId);
        return ResponseEntity.ok(ApiResponse.success(transactions, "Transactions fetched successfully"));
    }
}
