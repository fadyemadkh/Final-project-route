function PrivacyPolicy() {
  return (
    <div className="container mx-auto px-4 py-12 max-w-4xl">
      <h1 className="text-4xl font-bold mb-8">Privacy Policy</h1>
      <p className="text-gray-600 mb-8">
        Last updated: {new Date().toLocaleDateString()}. ShopMart is committed to protecting your privacy.
      </p>

      <div className="space-y-8">
        <section>
          <h2 className="text-2xl font-bold text-gray-900 mb-4">1. Data Collection</h2>
          <p className="text-gray-600 leading-relaxed">
            We collect information you provide when creating an account, placing an order, or contacting us. 
            This includes your name, email address, phone number, shipping address, and payment information. 
            We use this data to process orders, communicate about your purchases, and improve our services.
          </p>
        </section>

        <section>
          <h2 className="text-2xl font-bold text-gray-900 mb-4">2. Cookies</h2>
          <p className="text-gray-600 leading-relaxed">
            Our website uses cookies to enhance your browsing experience. Cookies help us remember your preferences, 
            keep you logged in, and analyze site traffic. You can control cookie settings through your browser, 
            but disabling cookies may affect certain features of our website.
          </p>
        </section>

        <section>
          <h2 className="text-2xl font-bold text-gray-900 mb-4">3. Payments</h2>
          <p className="text-gray-600 leading-relaxed">
            Payment information is processed securely. We do not store your full credit card details on our servers. 
            Card transactions are handled by certified payment processors. For Cash on Delivery orders, 
            payment is collected upon delivery. We maintain records of transaction history for order fulfillment and support.
          </p>
        </section>

        <section>
          <h2 className="text-2xl font-bold text-gray-900 mb-4">4. Order Tracking</h2>
          <p className="text-gray-600 leading-relaxed">
            When you place an order, we collect shipping details to fulfill and deliver your purchase. 
            Order status (Pending, Shipped, Delivered) is tracked and available in your account. 
            We may share limited delivery information with logistics partners to facilitate shipping.
          </p>
        </section>

        <section>
          <h2 className="text-2xl font-bold text-gray-900 mb-4">5. User Rights</h2>
          <p className="text-gray-600 leading-relaxed">
            You have the right to access, correct, or delete your personal data. You may update your account 
            information at any time. To request data deletion or exercise other privacy rights, contact us at 
            support@shopmart.com. We will respond to your request within 30 days.
          </p>
        </section>

        <section>
          <h2 className="text-2xl font-bold text-gray-900 mb-4">Contact Us</h2>
          <p className="text-gray-600 leading-relaxed">
            For privacy-related questions, email us at support@shopmart.com or call +1 (555) 123-4567.
          </p>
        </section>
      </div>
    </div>
  )
}

export default PrivacyPolicy
