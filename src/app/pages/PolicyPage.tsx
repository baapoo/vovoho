import { useParams } from 'react-router-dom';

const policyContent: Record<string, { title: string; content: string }> = {
  terms: {
    title: 'Terms & Conditions',
    content: `
These Terms and Conditions govern your use of our website and services. By accessing or using our website, you agree to be bound by these terms.

1. General Information
Evokomoribi (Dongguan) Technology Co., Ltd. operates as a B2B manufacturer and supplier of adult wellness products.

2. Use of Website
This website is intended for business-to-business transactions only. You must be at least 18 years of age to use this website.

3. Product Information
While we strive to provide accurate product information, specifications may be subject to change without notice.

4. Orders and Quotations
All orders are subject to acceptance and availability. Quotations provided are valid for 30 days unless otherwise stated.

5. Intellectual Property
All content on this website, including images, text, and logos, is the property of Evokomoribi and protected by copyright laws.

6. Limitation of Liability
We shall not be liable for any indirect, incidental, or consequential damages arising from the use of our products or services.

7. Governing Law
These terms shall be governed by and construed in accordance with the laws of the People's Republic of China.

For questions about these terms, please contact us at our provided contact information.
    `
  },
  privacy: {
    title: 'Privacy Policy',
    content: `
Evokomoribi (Dongguan) Technology Co., Ltd. is committed to protecting your privacy. This policy outlines how we collect, use, and protect your information.

1. Information We Collect
We collect information you provide through inquiry forms, including name, email, company name, phone number, and message content.

2. Use of Information
Your information is used to:
- Respond to your inquiries
- Provide product information
- Process business transactions
- Improve our services

3. Data Protection
We implement appropriate security measures to protect your personal information from unauthorized access or disclosure.

4. Information Sharing
We do not sell or rent your personal information to third parties. Information may be shared only as necessary to fulfill your requests or comply with legal requirements.

5. Cookies
Our website may use cookies to enhance user experience. You can disable cookies in your browser settings.

6. Third-Party Links
Our website may contain links to third-party sites. We are not responsible for the privacy practices of these sites.

7. Data Retention
We retain your information only as long as necessary to fulfill the purposes outlined in this policy.

8. Your Rights
You have the right to access, correct, or delete your personal information. Contact us to exercise these rights.

9. Changes to Policy
We may update this policy from time to time. Changes will be posted on this page.

For privacy-related questions, please contact us.
    `
  },
  shipping: {
    title: 'Shipping & Deliveries',
    content: `
Shipping and delivery terms for Evokomoribi products.

1. Shipping Methods
We offer various shipping methods depending on your location and order size:
- Air Freight
- Sea Freight
- Express Courier (DHL, FedEx, UPS)

2. Delivery Times
Delivery times vary based on:
- Shipping method selected
- Destination country
- Customs clearance processes
- Product availability

Typical delivery times:
- Express Courier: 3-7 business days
- Air Freight: 7-14 business days
- Sea Freight: 30-45 business days

3. Shipping Costs
Shipping costs are calculated based on:
- Package weight and dimensions
- Destination
- Shipping method

Detailed quotes will be provided before order confirmation.

4. Order Tracking
Once your order ships, we provide tracking information so you can monitor your shipment's progress.

5. Customs and Duties
International shipments may be subject to customs duties and taxes. These charges are the responsibility of the recipient.

6. Delivery Issues
If you experience delivery issues, please contact us within 48 hours of the scheduled delivery date.

7. Packaging
All products are packaged discreetly and securely to ensure safe delivery and maintain privacy.

For shipping inquiries, please contact our sales team.
    `
  },
  'shipping-policy': {
    title: 'Shipping Policy',
    content: `
Our comprehensive shipping policy for business partners.

1. Processing Time
Orders are typically processed within 3-5 business days. Custom orders may require additional time.

2. Minimum Order Quantities
Minimum order quantities (MOQ) apply to most products. Please contact us for specific MOQ information.

3. Packaging
We use industry-standard packaging to ensure product safety during transit. Custom packaging options are available upon request.

4. Insurance
Shipping insurance is available for all orders. We recommend insurance for high-value shipments.

5. Damaged Goods
If you receive damaged goods, please:
- Document the damage with photos
- Contact us within 48 hours
- Do not discard packaging materials

6. Lost Shipments
If your shipment is lost, please contact us immediately. We will work with the carrier to locate your order or arrange a replacement.

7. Delivery Address
Please ensure delivery addresses are accurate and complete. We are not responsible for delays or non-delivery due to incorrect addresses.

8. Signature Requirements
Some shipments may require a signature upon delivery. Please ensure someone is available to receive the package.

Contact our logistics team for specific shipping policy questions.
    `
  },
  returns: {
    title: 'Returns & Warranty',
    content: `
Returns and warranty information for Evokomoribi products.

1. Return Policy
We accept returns under the following conditions:
- Products are defective or damaged
- Products do not match the specifications ordered
- Return request is made within 30 days of delivery

2. Return Process
To initiate a return:
1. Contact our customer service team
2. Provide order number and reason for return
3. Obtain return authorization (RA) number
4. Ship products back in original packaging

3. Refunds
Approved refunds will be processed within 14 business days of receiving returned products. Refund method will match original payment method.

4. Warranty
Our products come with the following warranty coverage:
- 12-month warranty on manufacturing defects
- Warranty does not cover misuse, accidents, or normal wear and tear

5. Warranty Claims
To file a warranty claim:
1. Contact our support team
2. Provide proof of purchase
3. Describe the defect
4. Return product if requested

6. Non-Returnable Items
The following items cannot be returned:
- Custom-made products
- Products used or removed from original packaging (except for defect claims)
- Clearance or sale items

7. Return Shipping Costs
Return shipping costs are:
- Covered by us if product is defective or incorrect
- Responsibility of buyer for other returns

For returns and warranty inquiries, contact our customer service team.
    `
  },
  'route-protection': {
    title: 'Route Protection',
    content: `
Information about shipment protection services.

1. What is Route Protection?
Route Protection is an optional service that protects your shipment against loss, theft, or damage during transit.

2. Coverage
Route Protection covers:
- Lost packages
- Stolen packages
- Damaged packages

3. How to Add Protection
Route Protection can be added to your order during checkout for a small additional fee based on order value.

4. Filing a Claim
If your protected shipment has an issue:
1. Contact us within 48 hours of scheduled delivery
2. Provide order number and description of issue
3. Submit any required documentation

5. Claim Processing
Protected claims are typically processed within 5-7 business days. We will either replace the items or issue a refund.

6. Without Protection
Orders without Route Protection are shipped at buyer's risk. While we take care to ensure safe delivery, we cannot be held responsible for carrier-related issues without protection coverage.

7. Recommendation
We strongly recommend Route Protection for high-value orders or shipments to areas with delivery challenges.

Contact us to learn more about Route Protection options.
    `
  },
  'privacy-choices': {
    title: 'Your Privacy Choices',
    content: `
Information about your privacy rights and choices.

1. Right to Access
You have the right to request access to the personal information we hold about you.

2. Right to Correction
You can request correction of inaccurate or incomplete personal information.

3. Right to Deletion
You may request deletion of your personal information, subject to legal and contractual obligations.

4. Right to Data Portability
You can request a copy of your data in a structured, commonly used format.

5. Marketing Communications
You can opt out of marketing communications at any time by:
- Clicking unsubscribe in emails
- Contacting us directly

6. Cookie Preferences
You can manage cookie preferences through your browser settings.

7. Do Not Track
Our website responds to Do Not Track signals where applicable.

8. How to Exercise Your Rights
To exercise any of these rights:
- Email us at your provided contact email
- Call us at +86 131 4328 3592
- Write to us at our company address

9. Response Time
We will respond to your requests within 30 days.

10. Verification
We may need to verify your identity before processing certain requests.

For privacy choice questions, please contact our privacy team.
    `
  },
  faq: {
    title: 'Frequently Asked Questions',
    content: `
Common questions about our products and services.

Q: What types of products do you manufacture?
A: We specialize in adult wellness and intimate products, including various types of personal care devices and accessories.

Q: What are your minimum order quantities (MOQ)?
A: MOQ varies by product. Please contact our sales team for specific information.

Q: Do you offer custom manufacturing?
A: Yes, we offer OEM and ODM services. Contact us to discuss your custom requirements.

Q: How can I request product samples?
A: Contact our sales team with your company information and specific product interests. Sample terms will be provided.

Q: What certifications do your products have?
A: Our products meet international quality and safety standards. Specific certifications vary by product line.

Q: What payment methods do you accept?
A: We accept bank transfers, letters of credit, and other standard B2B payment methods.

Q: How long does production take?
A: Production time varies based on order size and product type, typically 15-30 days after order confirmation.

Q: Do you ship worldwide?
A: Yes, we ship to most countries worldwide. Some restrictions may apply based on local regulations.

Q: Can I visit your factory?
A: Yes, factory visits can be arranged. Please contact us in advance to schedule.

Q: How do I become a distributor?
A: Contact our business development team to discuss distribution opportunities in your region.

For additional questions, please contact us directly.
    `
  },
  warranty: {
    title: 'Warranty Information',
    content: `
Comprehensive warranty information for Evokomoribi products.

1. Standard Warranty
All our products come with a 12-month manufacturing defect warranty from the date of purchase.

2. Warranty Coverage
The warranty covers:
- Manufacturing defects
- Material defects
- Workmanship issues

3. What's Not Covered
The warranty does not cover:
- Normal wear and tear
- Misuse or abuse
- Unauthorized modifications
- Damage from accidents
- Cosmetic damage that doesn't affect functionality

4. Warranty Service
To obtain warranty service:
1. Contact our support team
2. Provide proof of purchase
3. Describe the issue
4. Return product if requested (we cover return shipping for warranty items)

5. Remedy Options
For valid warranty claims, we will either:
- Repair the product
- Replace the product
- Provide a refund (at our discretion)

6. Extended Warranty
Extended warranty options may be available for purchase. Contact sales for details.

7. Commercial Use
Products used in commercial settings may have different warranty terms. Please inquire for commercial warranty information.

8. Warranty Transfer
Warranties are non-transferable and valid only for the original purchaser.

9. International Warranties
Warranty terms apply globally. Service options may vary by location.

For warranty questions or to file a claim, contact our customer service team.
    `
  }
};

export function PolicyPage() {
  const { page } = useParams<{ page: string }>();
  const policy = page ? policyContent[page] : null;

  if (!policy) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="text-center">
          <h1 className="text-3xl font-bold text-gray-900 mb-4">Page Not Found</h1>
          <p className="text-gray-600">The requested policy page could not be found.</p>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gray-50 py-12">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="bg-white rounded-lg shadow-lg p-8">
          <h1 className="text-4xl font-bold text-gray-900 mb-8">{policy.title}</h1>
          <div className="prose max-w-none">
            <div className="text-gray-700 whitespace-pre-line leading-relaxed">
              {policy.content}
            </div>
          </div>
          <div className="mt-12 pt-8 border-t border-gray-200">
            <h2 className="text-xl font-semibold text-gray-900 mb-4">Contact Us</h2>
            <p className="text-gray-700">
              If you have questions about this policy, please contact:<br />
              <strong>Evokomoribi (Dongguan) Technology Co., Ltd.</strong><br />
              Phone: +86 131 4328 3592<br />
              Email: Contact us through our contact form<br />
              Address: No. 158, Changqing South Road, Chang'an Town, Dongguan, Guangdong, China
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}
