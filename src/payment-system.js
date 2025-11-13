/* eslint-disable max-classes-per-file */

class Payment {
  status = 'pending'
  static amountSpent = 0

  constructor(amount, recipient) {
    this.amount = amount;
    this.recipient = recipient;
  }

  process() {
    Payment.amountSpent += this.amount;
    this.status = 'completed';
    return `Payment of $${this.amount} to ${this.recipient} completed`;
  }

  getDetails() {
    return `$${this.amount} to ${this.recipient} - Status: ${this.status}`;
  }
}

class CreditCardPayment extends Payment {
  constructor(amount, recipient, cardNumber) {
    super(amount, recipient);
    this.cardNumber = cardNumber;
  }

  process() {
    return `${super.process()} via Credit Card ****${this.cardNumber.slice(-4)}`;
  }

  getDetails() {
    return `${super.getDetails()} (Card: ****${this.cardNumber.slice(-4)})`;
  }
}

class PayPalPayment extends Payment {
  constructor(amount, recipient, email) {
    super(amount, recipient);
    this.email = email;
  }

  process() {
    return `${super.process()} via PayPal (${this.email})`;
  }

  getDetails() {
    return `${super.getDetails()} (PayPal: ${this.email})`;
  }
}

const processPayments = (payments) => {
  Payment.amountSpent = 0;
  payments.forEach(payment => {
    console.log(payment.getDetails());
    console.log(payment.process());
  });
  return Payment.amountSpent;
};

module.exports = {
  Payment,
  CreditCardPayment,
  PayPalPayment,
  processPayments,
};
