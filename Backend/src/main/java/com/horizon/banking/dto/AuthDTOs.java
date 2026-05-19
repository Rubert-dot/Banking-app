package com.horizon.banking.dto;

import jakarta.validation.constraints.*;

public class AuthDTOs {

    public static class SignUpRequest {
        @NotBlank private String firstName;
        @NotBlank private String lastName;
        @Email @NotBlank private String email;
        @NotBlank @Size(min = 8) private String password;
        private String address, city, state, postalCode, dateOfBirth, phone;

        public String getFirstName() { return firstName; }
        public String getLastName() { return lastName; }
        public String getEmail() { return email; }
        public String getPassword() { return password; }
        public String getAddress() { return address; }
        public String getCity() { return city; }
        public String getState() { return state; }
        public String getPostalCode() { return postalCode; }
        public String getDateOfBirth() { return dateOfBirth; }
        public String getPhone() { return phone; }
        public void setFirstName(String v) { this.firstName = v; }
        public void setLastName(String v) { this.lastName = v; }
        public void setEmail(String v) { this.email = v; }
        public void setPassword(String v) { this.password = v; }
        public void setAddress(String v) { this.address = v; }
        public void setCity(String v) { this.city = v; }
        public void setState(String v) { this.state = v; }
        public void setPostalCode(String v) { this.postalCode = v; }
        public void setDateOfBirth(String v) { this.dateOfBirth = v; }
        public void setPhone(String v) { this.phone = v; }
    }

    public static class SignInRequest {
        @Email @NotBlank private String email;
        @NotBlank private String password;
        public String getEmail() { return email; }
        public String getPassword() { return password; }
        public void setEmail(String v) { this.email = v; }
        public void setPassword(String v) { this.password = v; }
    }

    public static class AuthResponse {
        private String token, email, firstName, lastName, message;
        private Long userId;

        public static AuthResponseBuilder builder() { return new AuthResponseBuilder(); }

        public static class AuthResponseBuilder {
            private String token, email, firstName, lastName, message;
            private Long userId;
            public AuthResponseBuilder token(String v) { this.token = v; return this; }
            public AuthResponseBuilder email(String v) { this.email = v; return this; }
            public AuthResponseBuilder firstName(String v) { this.firstName = v; return this; }
            public AuthResponseBuilder lastName(String v) { this.lastName = v; return this; }
            public AuthResponseBuilder userId(Long v) { this.userId = v; return this; }
            public AuthResponseBuilder message(String v) { this.message = v; return this; }
            public AuthResponse build() {
                AuthResponse r = new AuthResponse();
                r.token = token; r.email = email; r.firstName = firstName;
                r.lastName = lastName; r.userId = userId; r.message = message;
                return r;
            }
        }

        public String getToken() { return token; }
        public String getEmail() { return email; }
        public String getFirstName() { return firstName; }
        public String getLastName() { return lastName; }
        public Long getUserId() { return userId; }
        public String getMessage() { return message; }
    }
}