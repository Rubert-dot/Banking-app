package com.horizon.banking.model;

import jakarta.persistence.*;
import java.time.LocalDateTime;
import java.util.List;

@Entity
@Table(name = "users")
public class User {
    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;
    @Column(nullable = false) private String firstName;
    @Column(nullable = false) private String lastName;
    @Column(nullable = false, unique = true) private String email;
    @Column(nullable = false) private String password;
    private String address;
    private String city;
    private String state;
    private String postalCode;
    private String dateOfBirth;
    private String phone;
    @Column(updatable = false) private LocalDateTime createdAt;
    private LocalDateTime updatedAt;
    @OneToMany(mappedBy = "user", cascade = CascadeType.ALL, fetch = FetchType.LAZY)
    private List<BankAccount> bankAccounts;

    public User() {}
    public User(Long id, String firstName, String lastName, String email, String password,
                String address, String city, String state, String postalCode,
                String dateOfBirth, String phone, LocalDateTime createdAt,
                LocalDateTime updatedAt, List<BankAccount> bankAccounts) {
        this.id = id; this.firstName = firstName; this.lastName = lastName;
        this.email = email; this.password = password; this.address = address;
        this.city = city; this.state = state; this.postalCode = postalCode;
        this.dateOfBirth = dateOfBirth; this.phone = phone;
        this.createdAt = createdAt; this.updatedAt = updatedAt;
        this.bankAccounts = bankAccounts;
    }

    public static UserBuilder builder() { return new UserBuilder(); }

    public static class UserBuilder {
        private String firstName, lastName, email, password, address, city, state, postalCode, dateOfBirth, phone;
        public UserBuilder firstName(String v) { this.firstName = v; return this; }
        public UserBuilder lastName(String v) { this.lastName = v; return this; }
        public UserBuilder email(String v) { this.email = v; return this; }
        public UserBuilder password(String v) { this.password = v; return this; }
        public UserBuilder address(String v) { this.address = v; return this; }
        public UserBuilder city(String v) { this.city = v; return this; }
        public UserBuilder state(String v) { this.state = v; return this; }
        public UserBuilder postalCode(String v) { this.postalCode = v; return this; }
        public UserBuilder dateOfBirth(String v) { this.dateOfBirth = v; return this; }
        public UserBuilder phone(String v) { this.phone = v; return this; }
        public User build() {
            User u = new User();
            u.firstName = firstName; u.lastName = lastName; u.email = email;
            u.password = password; u.address = address; u.city = city;
            u.state = state; u.postalCode = postalCode; u.dateOfBirth = dateOfBirth;
            u.phone = phone;
            return u;
        }
    }

    @PrePersist protected void onCreate() { createdAt = LocalDateTime.now(); updatedAt = LocalDateTime.now(); }
    @PreUpdate protected void onUpdate() { updatedAt = LocalDateTime.now(); }

    public Long getId() { return id; }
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
    public LocalDateTime getCreatedAt() { return createdAt; }
    public LocalDateTime getUpdatedAt() { return updatedAt; }
    public List<BankAccount> getBankAccounts() { return bankAccounts; }
    public void setId(Long id) { this.id = id; }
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
    public void setCreatedAt(LocalDateTime v) { this.createdAt = v; }
    public void setUpdatedAt(LocalDateTime v) { this.updatedAt = v; }
    public void setBankAccounts(List<BankAccount> v) { this.bankAccounts = v; }
}