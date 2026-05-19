package com.horizon.banking.dto;

import com.horizon.banking.model.BankAccount;
import jakarta.validation.constraints.*;
import java.math.BigDecimal;
import java.time.LocalDateTime;
import java.util.List;

public class BankDTOs {

    public static class BankAccountRequest {
        @NotBlank
        private String accountName;
        @NotBlank
        private String bankName;
        @NotNull
        private BankAccount.AccountType accountType;
        @NotBlank
        private String ifscCode;
        private String branchName;

        public BankAccountRequest() {
        }

        public String getAccountName() {
            return accountName;
        }

        public String getBankName() {
            return bankName;
        }

        public BankAccount.AccountType getAccountType() {
            return accountType;
        }

        public String getIfscCode() {
            return ifscCode;
        }

        public String getBranchName() {
            return branchName;
        }

        public void setAccountName(String v) {
            this.accountName = v;
        }

        public void setBankName(String v) {
            this.bankName = v;
        }

        public void setAccountType(BankAccount.AccountType v) {
            this.accountType = v;
        }

        public void setIfscCode(String v) {
            this.ifscCode = v;
        }

        public void setBranchName(String v) {
            this.branchName = v;
        }
    }

    public static class BankAccountResponse {
        private Long id;
        private String accountNumber, accountName, bankName, accountType, ifscCode, branchName, accountMask;
        private BigDecimal currentBalance, availableBalance;
        private LocalDateTime createdAt;

        public BankAccountResponse() {
        }

        public static Builder builder() {
            return new Builder();
        }

        public static class Builder {
            private Long id;
            private String accountNumber, accountName, bankName, accountType, ifscCode, branchName, accountMask;
            private BigDecimal currentBalance, availableBalance;
            private LocalDateTime createdAt;

            public Builder id(Long v) {
                this.id = v;
                return this;
            }

            public Builder accountNumber(String v) {
                this.accountNumber = v;
                return this;
            }

            public Builder accountName(String v) {
                this.accountName = v;
                return this;
            }

            public Builder bankName(String v) {
                this.bankName = v;
                return this;
            }

            public Builder accountType(String v) {
                this.accountType = v;
                return this;
            }

            public Builder currentBalance(BigDecimal v) {
                this.currentBalance = v;
                return this;
            }

            public Builder availableBalance(BigDecimal v) {
                this.availableBalance = v;
                return this;
            }

            public Builder ifscCode(String v) {
                this.ifscCode = v;
                return this;
            }

            public Builder branchName(String v) {
                this.branchName = v;
                return this;
            }

            public Builder accountMask(String v) {
                this.accountMask = v;
                return this;
            }

            public Builder createdAt(LocalDateTime v) {
                this.createdAt = v;
                return this;
            }

            public BankAccountResponse build() {
                BankAccountResponse r = new BankAccountResponse();
                r.id = id;
                r.accountNumber = accountNumber;
                r.accountName = accountName;
                r.bankName = bankName;
                r.accountType = accountType;
                r.currentBalance = currentBalance;
                r.availableBalance = availableBalance;
                r.ifscCode = ifscCode;
                r.branchName = branchName;
                r.accountMask = accountMask;
                r.createdAt = createdAt;
                return r;
            }
        }

        public Long getId() {
            return id;
        }

        public String getAccountNumber() {
            return accountNumber;
        }

        public String getAccountName() {
            return accountName;
        }

        public String getBankName() {
            return bankName;
        }

        public String getAccountType() {
            return accountType;
        }

        public BigDecimal getCurrentBalance() {
            return currentBalance;
        }

        public BigDecimal getAvailableBalance() {
            return availableBalance;
        }

        public String getIfscCode() {
            return ifscCode;
        }

        public String getBranchName() {
            return branchName;
        }

        public String getAccountMask() {
            return accountMask;
        }

        public LocalDateTime getCreatedAt() {
            return createdAt;
        }
    }

    public static class AccountsSummaryResponse {
        private int totalBanks;
        private BigDecimal totalCurrentBalance, totalAvailableBalance;
        private List<BankAccountResponse> accounts;

        public AccountsSummaryResponse() {
        }

        public static Builder builder() {
            return new Builder();
        }

        public static class Builder {
            private int totalBanks;
            private BigDecimal totalCurrentBalance, totalAvailableBalance;
            private List<BankAccountResponse> accounts;

            public Builder totalBanks(int v) {
                this.totalBanks = v;
                return this;
            }

            public Builder totalCurrentBalance(BigDecimal v) {
                this.totalCurrentBalance = v;
                return this;
            }

            public Builder totalAvailableBalance(BigDecimal v) {
                this.totalAvailableBalance = v;
                return this;
            }

            public Builder accounts(List<BankAccountResponse> v) {
                this.accounts = v;
                return this;
            }

            public AccountsSummaryResponse build() {
                AccountsSummaryResponse r = new AccountsSummaryResponse();
                r.totalBanks = totalBanks;
                r.totalCurrentBalance = totalCurrentBalance;
                r.totalAvailableBalance = totalAvailableBalance;
                r.accounts = accounts;
                return r;
            }
        }

        public int getTotalBanks() {
            return totalBanks;
        }

        public BigDecimal getTotalCurrentBalance() {
            return totalCurrentBalance;
        }

        public BigDecimal getTotalAvailableBalance() {
            return totalAvailableBalance;
        }

        public List<BankAccountResponse> getAccounts() {
            return accounts;
        }
    }

    public static class TransactionResponse {
        private Long id;
        private String name, type, status, category, paymentChannel, description;
        private String senderAccountNumber, receiverAccountNumber;
        private BigDecimal amount;
        private boolean pending;
        private LocalDateTime createdAt;

        public TransactionResponse() {
        }

        public static Builder builder() {
            return new Builder();
        }

        public static class Builder {
            private Long id;
            private String name, type, status, category, paymentChannel, description;
            private String senderAccountNumber, receiverAccountNumber;
            private BigDecimal amount;
            private boolean pending;
            private LocalDateTime createdAt;

            public Builder id(Long v) {
                this.id = v;
                return this;
            }

            public Builder name(String v) {
                this.name = v;
                return this;
            }

            public Builder amount(BigDecimal v) {
                this.amount = v;
                return this;
            }

            public Builder type(String v) {
                this.type = v;
                return this;
            }

            public Builder status(String v) {
                this.status = v;
                return this;
            }

            public Builder category(String v) {
                this.category = v;
                return this;
            }

            public Builder paymentChannel(String v) {
                this.paymentChannel = v;
                return this;
            }

            public Builder description(String v) {
                this.description = v;
                return this;
            }

            public Builder pending(boolean v) {
                this.pending = v;
                return this;
            }

            public Builder senderAccountNumber(String v) {
                this.senderAccountNumber = v;
                return this;
            }

            public Builder receiverAccountNumber(String v) {
                this.receiverAccountNumber = v;
                return this;
            }

            public Builder createdAt(LocalDateTime v) {
                this.createdAt = v;
                return this;
            }

            public TransactionResponse build() {
                TransactionResponse r = new TransactionResponse();
                r.id = id;
                r.name = name;
                r.amount = amount;
                r.type = type;
                r.status = status;
                r.category = category;
                r.paymentChannel = paymentChannel;
                r.description = description;
                r.pending = pending;
                r.senderAccountNumber = senderAccountNumber;
                r.receiverAccountNumber = receiverAccountNumber;
                r.createdAt = createdAt;
                return r;
            }
        }

        public Long getId() {
            return id;
        }

        public String getName() {
            return name;
        }

        public BigDecimal getAmount() {
            return amount;
        }

        public String getType() {
            return type;
        }

        public String getStatus() {
            return status;
        }

        public String getCategory() {
            return category;
        }

        public String getPaymentChannel() {
            return paymentChannel;
        }

        public String getDescription() {
            return description;
        }

        public boolean isPending() {
            return pending;
        }

        public String getSenderAccountNumber() {
            return senderAccountNumber;
        }

        public String getReceiverAccountNumber() {
            return receiverAccountNumber;
        }

        public LocalDateTime getCreatedAt() {
            return createdAt;
        }
    }

    public static class TransferRequest {
        @NotBlank
        private String receiverAccountNumber;
        @NotNull
        @DecimalMin("1.0")
        private BigDecimal amount;
        private String description;
        @NotNull
        private Long senderBankAccountId;

        public TransferRequest() {
        }

        public String getReceiverAccountNumber() {
            return receiverAccountNumber;
        }

        public BigDecimal getAmount() {
            return amount;
        }

        public String getDescription() {
            return description;
        }

        public Long getSenderBankAccountId() {
            return senderBankAccountId;
        }

        public void setReceiverAccountNumber(String v) {
            this.receiverAccountNumber = v;
        }

        public void setAmount(BigDecimal v) {
            this.amount = v;
        }

        public void setDescription(String v) {
            this.description = v;
        }

        public void setSenderBankAccountId(Long v) {
            this.senderBankAccountId = v;
        }
    }

    public static class RazorpayOrderRequest {
        @NotNull
        @DecimalMin("1.0")
        private BigDecimal amount;
        @NotBlank
        private String currency;
        private String description;
        private Long bankAccountId;

        public RazorpayOrderRequest() {
        }

        public BigDecimal getAmount() {
            return amount;
        }

        public String getCurrency() {
            return currency;
        }

        public String getDescription() {
            return description;
        }

        public Long getBankAccountId() {
            return bankAccountId;
        }

        public void setAmount(BigDecimal v) {
            this.amount = v;
        }

        public void setCurrency(String v) {
            this.currency = v;
        }

        public void setDescription(String v) {
            this.description = v;
        }

        public void setBankAccountId(Long v) {
            this.bankAccountId = v;
        }
    }

    public static class RazorpayOrderResponse {
        private String orderId, currency, keyId, userName, userEmail;
        private Long amount;

        public RazorpayOrderResponse() {
        }

        public static Builder builder() {
            return new Builder();
        }

        public static class Builder {
            private String orderId, currency, keyId, userName, userEmail;
            private Long amount;

            public Builder orderId(String v) {
                this.orderId = v;
                return this;
            }

            public Builder currency(String v) {
                this.currency = v;
                return this;
            }

            public Builder amount(Long v) {
                this.amount = v;
                return this;
            }

            public Builder keyId(String v) {
                this.keyId = v;
                return this;
            }

            public Builder userName(String v) {
                this.userName = v;
                return this;
            }

            public Builder userEmail(String v) {
                this.userEmail = v;
                return this;
            }

            public RazorpayOrderResponse build() {
                RazorpayOrderResponse r = new RazorpayOrderResponse();
                r.orderId = orderId;
                r.currency = currency;
                r.amount = amount;
                r.keyId = keyId;
                r.userName = userName;
                r.userEmail = userEmail;
                return r;
            }
        }

        public String getOrderId() {
            return orderId;
        }

        public String getCurrency() {
            return currency;
        }

        public Long getAmount() {
            return amount;
        }

        public String getKeyId() {
            return keyId;
        }

        public String getUserName() {
            return userName;
        }

        public String getUserEmail() {
            return userEmail;
        }
    }

    public static class RazorpayVerifyRequest {
        private String razorpayOrderId, razorpayPaymentId, razorpaySignature;
        private Long bankAccountId;
        private BigDecimal amount;

        public RazorpayVerifyRequest() {
        }

        public String getRazorpayOrderId() {
            return razorpayOrderId;
        }

        public String getRazorpayPaymentId() {
            return razorpayPaymentId;
        }

        public String getRazorpaySignature() {
            return razorpaySignature;
        }

        public Long getBankAccountId() {
            return bankAccountId;
        }

        public BigDecimal getAmount() {
            return amount;
        }

        public void setRazorpayOrderId(String v) {
            this.razorpayOrderId = v;
        }

        public void setRazorpayPaymentId(String v) {
            this.razorpayPaymentId = v;
        }

        public void setRazorpaySignature(String v) {
            this.razorpaySignature = v;
        }

        public void setBankAccountId(Long v) {
            this.bankAccountId = v;
        }

        public void setAmount(BigDecimal v) {
            this.amount = v;
        }
    }

    public static class ApiResponse<T> {
        private boolean success;
        private String message;
        private T data;

        public ApiResponse() {
        }

        public ApiResponse(boolean success, String message, T data) {
            this.success = success;
            this.message = message;
            this.data = data;
        }

        public static <T> ApiResponse<T> success(T data, String message) {
            return new ApiResponse<>(true, message, data);
        }

        public static <T> ApiResponse<T> error(String message) {
            return new ApiResponse<>(false, message, null);
        }

        public boolean isSuccess() {
            return success;
        }

        public String getMessage() {
            return message;
        }

        public T getData() {
            return data;
        }

        public void setSuccess(boolean v) {
            this.success = v;
        }

        public void setMessage(String v) {
            this.message = v;
        }

        public void setData(T v) {
            this.data = v;
        }
    }
}