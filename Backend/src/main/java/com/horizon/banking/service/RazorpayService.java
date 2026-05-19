package com.horizon.banking.service;

import com.horizon.banking.dto.BankDTOs.*;
import com.horizon.banking.model.BankAccount;
import com.horizon.banking.model.Transaction;
import com.horizon.banking.model.User;
import com.horizon.banking.repository.BankAccountRepository;
import com.horizon.banking.repository.TransactionRepository;
import com.razorpay.Order;
import com.razorpay.RazorpayClient;
import com.razorpay.RazorpayException;
import lombok.RequiredArgsConstructor;
import org.json.JSONObject;
import org.springframework.beans.factory.annotation.Value;
import org.springframework.stereotype.Service;

import javax.crypto.Mac;
import javax.crypto.spec.SecretKeySpec;
import java.math.BigDecimal;
import java.nio.charset.StandardCharsets;

@Service
@RequiredArgsConstructor
public class RazorpayService {

    @Value("${razorpay.key.id}")
    private String keyId;

    @Value("${razorpay.key.secret}")
    private String keySecret;

    private final BankAccountRepository bankAccountRepository;
    private final TransactionRepository transactionRepository;

    public RazorpayOrderResponse createOrder(User user, RazorpayOrderRequest request) {
        try {
            RazorpayClient client = new RazorpayClient(keyId, keySecret);

            // Razorpay expects amount in paise (1 INR = 100 paise)
            long amountInPaise = request.getAmount().multiply(BigDecimal.valueOf(100)).longValue();

            JSONObject orderRequest = new JSONObject();
            orderRequest.put("amount", amountInPaise);
            orderRequest.put("currency", request.getCurrency() != null ? request.getCurrency() : "INR");
            orderRequest.put("receipt", "receipt_" + System.currentTimeMillis());
            orderRequest.put("payment_capture", 1);

            Order order = client.orders.create(orderRequest);

            return RazorpayOrderResponse.builder()
                    .orderId(order.get("id"))
                    .currency(order.get("currency"))
                    .amount(amountInPaise)
                    .keyId(keyId)
                    .userName(user.getFirstName() + " " + user.getLastName())
                    .userEmail(user.getEmail())
                    .build();

        } catch (RazorpayException e) {
            throw new RuntimeException("Failed to create Razorpay order: " + e.getMessage());
        }
    }

    public TransactionResponse verifyAndSavePayment(User user, RazorpayVerifyRequest request) {
        // Verify signature
        if (!verifySignature(request.getRazorpayOrderId(), request.getRazorpayPaymentId(), request.getRazorpaySignature())) {
            throw new RuntimeException("Payment verification failed");
        }

        BankAccount account = bankAccountRepository.findById(request.getBankAccountId())
                .orElseThrow(() -> new RuntimeException("Bank account not found"));

        // Add balance to account
        account.setCurrentBalance(account.getCurrentBalance().add(request.getAmount()));
        account.setAvailableBalance(account.getCurrentBalance());
        bankAccountRepository.save(account);

        // Save transaction
        Transaction transaction = Transaction.builder()
                .name("Razorpay Deposit")
                .amount(request.getAmount())
                .type(Transaction.TransactionType.CREDIT)
                .status(Transaction.TransactionStatus.SUCCESS)
                .category("Payment")
                .paymentChannel("razorpay")
                .razorpayOrderId(request.getRazorpayOrderId())
                .razorpayPaymentId(request.getRazorpayPaymentId())
                .bankAccount(account)
                .build();

        Transaction saved = transactionRepository.save(transaction);

        // Reuse mapper from BankAccountService (or inline here)
        return TransactionResponse.builder()
                .id(saved.getId())
                .name(saved.getName())
                .amount(saved.getAmount())
                .type(saved.getType().name())
                .status(saved.getStatus().name())
                .category(saved.getCategory())
                .paymentChannel(saved.getPaymentChannel())
                .createdAt(saved.getCreatedAt())
                .build();
    }

    private boolean verifySignature(String orderId, String paymentId, String signature) {
        try {
            String payload = orderId + "|" + paymentId;
            Mac mac = Mac.getInstance("HmacSHA256");
            SecretKeySpec secretKeySpec = new SecretKeySpec(keySecret.getBytes(StandardCharsets.UTF_8), "HmacSHA256");
            mac.init(secretKeySpec);
            byte[] hash = mac.doFinal(payload.getBytes(StandardCharsets.UTF_8));
            StringBuilder hexString = new StringBuilder();
            for (byte b : hash) {
                String hex = Integer.toHexString(0xff & b);
                if (hex.length() == 1) hexString.append('0');
                hexString.append(hex);
            }
            return hexString.toString().equals(signature);
        } catch (Exception e) {
            return false;
        }
    }
}
