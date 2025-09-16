type PaymentResult = {
  success: boolean
  transactionId?: string
  error?: string
}

type RefundResult = PaymentResult & {
  refundedAmount: number
}

export interface PaymentProcessorI {
  processPayment(amount: number, currency: string): Promise<PaymentResult>
  refundPayment(transactionId: string): Promise<RefundResult>
}

export class StripePaymentProcessor implements PaymentProcessorI {
  processPayment(amount: number, currency: string): Promise<PaymentResult> {
    return new Promise((resolve) => {
      // Simulate payment processing
      setTimeout(() => {
        resolve({
          success: true,
          transactionId: `txn_${Date.now()}`,
        })
      }, 1000)
    })
  }

  refundPayment(transactionId: string): Promise<RefundResult> {
    return new Promise((resolve) => {
      // Simulate refund processing
      setTimeout(() => {
        resolve({
          success: true,
          transactionId,
          refundedAmount: 100, // Example amount
        })
      }, 1000)
    })
  }
}

export class PayPalPaymentProcessor implements PaymentProcessorI {
  processPayment(amount: number, currency: string): Promise<PaymentResult> {
    return new Promise((resolve) => {
      // Simulate payment processing
      setTimeout(() => {
        resolve({
          success: true,
          transactionId: `txn_${Date.now()}`,
        })
      }, 1000)
    })
  }

  refundPayment(transactionId: string): Promise<RefundResult> {
    return new Promise((resolve) => {
      // Simulate refund processing
      setTimeout(() => {
        resolve({
          success: true,
          transactionId,
          refundedAmount: 100, // Example amount
        })
      }, 1000)
    })
  }
}

class Checkout {
  constructor(private paymentProcessor: PaymentProcessorI) {}

  async makePayment(amount: number, currency: string): Promise<PaymentResult> {
    return this.paymentProcessor.processPayment(amount, currency)
  }

  async refundPayment(transactionId: string): Promise<RefundResult> {
    return this.paymentProcessor.refundPayment(transactionId)
  }
}


const stripe = new StripePaymentProcessor()

const checkout = new Checkout(stripe)

async function main() {
  const paymentResult = await checkout.makePayment(100, "USD")
  console.log("Payment Result:", paymentResult)

  if (paymentResult.success) {
    const refundResult = await checkout.refundPayment(paymentResult.transactionId!)
    console.log("Refund Result:", refundResult)
  }
}

main()