# AI-Powered Parametric Insurance for Gig Delivery Workers

## Overview

Gig delivery workers in India (Zomato, Swiggy, Amazon, Zepto, etc.) rely on daily deliveries as their primary source of income. However, external disruptions such as extreme weather, pollution, floods, or sudden curfews can prevent them from working and cause significant income loss.

This project proposes an *AI-powered parametric insurance platform* designed specifically for gig delivery workers. The platform automatically detects disruption events and triggers instant payouts to compensate workers for lost income.

Unlike traditional insurance systems that require manual claim filing, our platform provides *automated, transparent, and fast income protection* through real-time data monitoring and AI-driven risk assessment.

---

# Problem

Gig workers in India face unpredictable income due to external environmental and social disruptions.

Examples include:

* Heavy rainfall or floods preventing deliveries
* Extreme heat making outdoor work unsafe
* Severe air pollution affecting working hours
* Sudden curfews or zone closures

Currently, gig workers have *no insurance coverage for temporary income loss caused by these events*. Traditional insurance products focus on health, accidents, or vehicle damage, but they do not protect workers from disruption-related income loss.

Our platform addresses this gap by providing *parametric income protection insurance*.

---

# Persona

*Target Users:* Food delivery partners working for platforms such as Zomato or Swiggy.

*Example Persona*

Name: Rahul
Age: 27
Location: Bangalore
Occupation: Food Delivery Rider

Weekly Earnings: ₹6000–₹8000

Challenges:

* Cannot deliver during heavy rain or flooding
* Pollution and heat waves reduce working hours
* Sudden curfews or strikes block delivery zones
* No financial safety net for these situations

Goal: Protect gig workers like Rahul from sudden income loss caused by external disruptions.

---

# Solution

We propose an *AI-enabled parametric micro-insurance platform* for gig delivery workers.

The system works by:

1. Monitoring external disruption signals (weather, pollution, city restrictions)
2. Detecting when conditions prevent delivery work
3. Automatically triggering insurance claims
4. Instantly sending compensation payouts

Key advantages:

* No manual claims required
* Fast automated payouts
* Affordable weekly subscription
* Fraud-resistant system

---

# Insurance Model

The insurance operates on a *weekly subscription model*, aligned with the payment cycle of gig workers.

Example plans:

Basic Plan
Premium: ₹25 per week
Coverage: Up to ₹800 income protection

Standard Plan
Premium: ₹40 per week
Coverage: Up to ₹1500 income protection

Premium Plan
Premium: ₹60 per week
Coverage: Up to ₹2500 income protection

Premiums may dynamically adjust based on:

* Worker location
* Historical weather disruptions
* Flood-prone zones
* Pollution levels

This ensures fair pricing based on risk.

---

# AI Usage

Artificial Intelligence is used in three major areas.

## Risk Prediction

Machine learning models analyze historical data including:

* Weather patterns
* Pollution levels
* Flood occurrences
* Delivery activity trends

This helps estimate disruption risk for each worker location.

## Dynamic Premium Pricing

AI calculates the weekly premium based on:

* Worker location
* Risk probability
* Seasonal conditions

Example:
High flood-risk area → ₹40 weekly premium
Low-risk area → ₹22 weekly premium

## Fraud Detection

AI detects suspicious claims by:

* Validating worker GPS location
* Detecting duplicate claims
* Monitoring abnormal claim patterns
* Identifying location spoofing attempts

---

# System Architecture

High-Level Architecture:

Worker App (Mobile/Web Interface)

↓

API Gateway

↓

Backend Server
Handles policy management, claim processing, and trigger monitoring.

↓

Insurance Engine

* Premium calculation
* Trigger monitoring
* Claim automation

↓

AI Services

* Risk prediction model
* Fraud detection model

↓

External Data Sources

* Weather API
* Air Quality API
* Traffic data

↓

Database
Stores user profiles, policies, claims, and triggers.

↓

Payment Gateway
Handles payout simulation via test payment systems.

---

# Tech Stack

Frontend
React / Flutter

Backend
Node.js / FastAPI

Database
PostgreSQL / MongoDB

Machine Learning
Python (Scikit-learn / TensorFlow)

External APIs
OpenWeather API
AQI Pollution API
Traffic Data APIs

Payments (Simulation)
Razorpay Test Mode / Stripe Sandbox

Deployment
Docker / AWS / Firebase

---

# Parametric Triggers

The insurance system continuously monitors external conditions. When predefined thresholds are reached, payouts are triggered automatically.

Example triggers:

Heavy Rain
Condition: Rainfall > 50 mm in 3 hours
Impact: Deliveries halted
Payout: ₹300–₹500

Extreme Heat
Condition: Temperature > 42°C
Impact: Unsafe outdoor working conditions
Payout: ₹200–₹400

Severe Air Pollution
Condition: AQI > 350
Impact: Reduced working hours
Payout: ₹250–₹500

Curfew / Zone Closure
Condition: Government or platform restrictions
Impact: Delivery operations blocked
Payout: ₹400–₹700

---

# Workflow

Worker Registration
A delivery partner signs up on the platform and enters location and delivery platform details.

↓

Risk Assessment
AI calculates a risk score based on historical environmental conditions.

↓

Premium Calculation
The system generates a weekly premium based on the calculated risk level.

↓

Policy Activation
The worker subscribes to the insurance plan.

↓

Trigger Monitoring
The system continuously monitors environmental and social disruption signals.

↓

Disruption Event
If a trigger condition is detected (e.g., heavy rain), the system identifies income loss conditions.

↓

Automatic Claim Generation
The insurance system automatically generates a claim.

↓

Fraud Verification
AI validates worker activity and location to prevent fraudulent claims.

↓

Instant Payout
The payout is processed through a payment gateway simulation.

---

# Future Improvements

* Integration with delivery platform APIs for real-time worker activity data
* Advanced weather prediction models
* Hyperlocal risk maps for cities
* Blockchain-based claim verification
* Personalized insurance recommendations
