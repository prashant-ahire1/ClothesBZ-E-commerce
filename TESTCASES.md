# 🧪 ClothesBZ E-Commerce Web Application - Manual Test Cases

## 📌 Project Overview

This document contains manual test cases for the Web Application developed using React.js and Java Spring Boot.

# 🔐 Authentication Module

| TC ID         | Module | Priority | Preconditions                     | Test Steps                                     | Expected Result                      | Actual Result                        | Status |
| ------------- | ------ | -------- | --------------------------------- | ---------------------------------------------- | ------------------------------------ | ------------------------------------ | ------ |
| TC_LOGIN_001  | Login  | High     | User account exists               | Enter valid email and password and click login | User should login successfully       | User logged in successfully          | Pass   |
| TC_LOGIN_002  | Login  | High     | User account exists               | Enter valid email and invalid password         | Proper error message should display  | Error message displayed successfully | Pass   |
| TC_LOGIN_003  | Login  | Medium   | Login page opened                 | Click login without entering data              | Validation messages should appear    | Validation messages displayed        | Pass   |
| TC_SIGNUP_001 | Signup | High     | Signup page opened                | Enter valid registration details               | User account should be created       | Account created successfully         | Pass   |
| TC_SIGNUP_002 | Signup | Medium   | Existing email already registered | Register with existing email                   | Duplicate email error should display | Error displayed correctly            | Pass   |

---

# 🛒 Product Module

| TC ID          | Module          | Priority | Preconditions                  | Test Steps             | Expected Result                   | Actual Result                    | Status |
| -------------- | --------------- | -------- | ------------------------------ | ---------------------- | --------------------------------- | -------------------------------- | ------ |
| TC_PRODUCT_001 | Product Listing | High     | Products available in database | Open product page      | Products should display correctly | Products displayed successfully  | Pass   |
| TC_PRODUCT_002 | Product Details | Medium   | Product page opened            | Click on a product     | Product details page should open  | Product details opened correctly | Pass   |
| TC_PRODUCT_004 | Filter          | Medium   | Multiple categories available  | Apply category filter  | Products should filter properly   | Filter functionality working     | Pass   |

---

# 🛍️ Cart Module

| TC ID       | Module           | Priority | Preconditions             | Test Steps                    | Expected Result                    | Actual Result                  | Status |
| ----------- | ---------------- | -------- | ------------------------- | ----------------------------- | ---------------------------------- | ------------------------------ | ------ |
| TC_CART_001 | Add to Cart      | High     | User logged in            | Click Add to Cart button      | Product should add into cart       | Product added successfully     | Pass   |
| TC_CART_002 | Remove from Cart | Medium   | Product already in cart   | Remove product from cart      | Product should remove successfully | Product removed correctly      | Pass   |
| TC_CART_003 | Quantity Update  | Medium   | Product available in cart | Increase or decrease quantity | Cart total should update correctly | Total updated correctly        | Pass   |
| TC_CART_004 | Empty Cart       | Low      | Cart contains products    | Remove all products           | Empty cart message should display  | Message displayed successfully | Pass   |

---

# 💳 Checkout Module

| TC ID           | Module             | Priority | Preconditions                 | Test Steps               | Expected Result                       | Actual Result                     | Status |
| --------------- | ------------------ | -------- | ----------------------------- | ------------------------ | ------------------------------------- | --------------------------------- | ------ |
| TC_CHECKOUT_001 | Checkout           | High     | Products available in cart    | Proceed to checkout      | Checkout page should open             | Checkout page opened successfully | Pass   |
| TC_CHECKOUT_002 | Address Validation | Medium   | Checkout page opened          | Submit empty address     | Validation error should display       | Validation working correctly      | Pass   |
| TC_CHECKOUT_003 | Order Placement    | High     | Valid payment details entered | Complete payment process | Order should place successfully       | Order placed successfully         | Pass   |
| TC_CHECKOUT_004 | Payment Failure    | Medium   | Payment gateway active        | Cancel payment process   | Proper failure message should display | Failure message displayed         | Pass   |

---

# 📦 Order Module

| TC ID        | Module           | Priority | Preconditions        | Test Steps         | Expected Result                     | Actual Result                   | Status |
| ------------ | ---------------- | -------- | -------------------- | ------------------ | ----------------------------------- | ------------------------------- | ------ |
| TC_ORDER_001 | Order History    | Medium   | User logged in       | Open orders page   | User orders should display          | Orders displayed correctly      | Pass   |
| TC_ORDER_002 | Order Status     | Medium   | Order already placed | Check order status | Correct order status should display | Status displayed correctly      | Pass   |


---


# 📱 UI/UX Testing

| TC ID     | Module            | Priority | Preconditions       | Test Steps                    | Expected Result                 | Actual Result                | Status |
| --------- | ----------------- | -------- | ------------------- | ----------------------------- | ------------------------------- | ---------------------------- | ------ |
| TC_UI_001 | Responsive Design | Medium   | Application running | Open app on different devices | UI should adjust properly       | Responsive design working    | Pass   |
| TC_UI_002 | Navigation Links  | Medium   | Homepage opened     | Click all navigation links    | Links should redirect correctly | Navigation working correctly | Pass   |
| TC_UI_003 | Button Alignment  | Low      | Application opened  | Check UI components           | Buttons should align properly   | UI alignment correct         | Pass   |

---

# ⚡ Performance Testing

| TC ID       | Module           | Priority | Preconditions         | Test Steps                   | Expected Result                     | Actual Result                        | Status |
| ----------- | ---------------- | -------- | --------------------- | ---------------------------- | ----------------------------------- | ------------------------------------ | ------ |
| TC_PERF_001 | Page Load Speed  | Medium   | Application running   | Open different pages         | Pages should load quickly           | Pages loading within acceptable time | Pass   |
| TC_PERF_002 | Concurrent Users | Medium   | Multiple users active | Access system simultaneously | System should handle users properly | Application stable under load        | Pass   |

---

# 🛠️ Testing Types Covered

* Functional Testing
* UI Testing
* Integration Testing
* Security Testing
* Performance Testing
* API Testing

