package com.horizon.banking.controller;

import com.horizon.banking.dto.BankDTOs.*;
import com.horizon.banking.model.User;
import com.horizon.banking.service.AuthService;
import com.horizon.banking.service.RazorpayService;
import jakarta.validation.Valid;
import lombok.RequiredArgsConstructor;
import org.springframework.http.ResponseEntity;
import org.springframework.security.core.Authentication;
import org.springframework.web.bind.annotation.*;

@RestController
@RequestMapping("/api/razorpay")
@RequiredArgsConstructor
public class RazorpayController {

    private final RazorpayService razorpayService;
    private final AuthService authService;

    @PostMapping("/create-order")
    public ResponseEntity<ApiResponse<RazorpayOrderResponse>> createOrder(
            @Valid @RequestBody RazorpayOrderRequest request,
            Authentication auth) {
        User user = authService.getCurrentUser(auth.getName());
        RazorpayOrderResponse response = razorpayService.createOrder(user, request);
        return ResponseEntity.ok(ApiResponse.success(response, "Order created successfully"));
    }

    @PostMapping("/verify")
    public ResponseEntity<ApiResponse<TransactionResponse>> verifyPayment(
            @RequestBody RazorpayVerifyRequest request,
            Authentication auth) {
        User user = authService.getCurrentUser(auth.getName());
        TransactionResponse response = razorpayService.verifyAndSavePayment(user, request);
        return ResponseEntity.ok(ApiResponse.success(response, "Payment verified successfully"));
    }

    @PostMapping("/webhook")
    public ResponseEntity<String> handleWebhook(@RequestBody String payload) {
        // Handle Razorpay webhooks if needed
        return ResponseEntity.ok("Webhook received");
    }
}
