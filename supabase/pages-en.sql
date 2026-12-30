-- PIECE — English bodies for the four pages she wrote. Her Arabic is untouched.
update pages set body_en='In PIECE, we believe the small details are what make the difference.
Our story began with our love for things made by hand, and for pieces that carry time, effort and care for detail.
We offer products made with love, each piece with its own character and personality.
Because every piece is not just a product, but a story worth being part of yours.
PIECE — More Than Just a Piece.', updated_at=now() where slug='about';
update pages set body_en='## How do I order a product?
Choose the product, add it to the bag, and follow the steps to finish the order on the site.

## Are the products ready, or made to order?
Some products are available and ready to ship, and some are made after the order is confirmed. Each product''s status and preparation time are shown on its page.

## Can I ask for a change to a product?
If the product supports customisation, you will find the available options on its page.

## Are the products made by hand?
Yes, PIECE products are made by hand, with care for detail and quality of work.

## What payment methods are available?
The payment methods available are shown while you finish the order on the site.

## Do you ship to all governorates in Egypt?
Shipping zones, their cost and the expected time are shown while you finish the order.

## How can I follow my order?
From your account on the site, in the My Orders section, you can follow the order''s status and details.

## What do I do if I receive a product with a fault?
Contact us through the support channels shown on the site, and send the order number and clear photos of the problem.', updated_at=now() where slug='faq';
update pages set body_en='At PIECE, we respect our customers'' privacy and are committed to keeping the personal data given through the site.

## The data we collect
Name and contact details, phone number and email, shipping and billing address, order and purchase details, and the technical usage data needed to run and improve the site.

## How we use your data
Confirming, preparing and shipping orders; contacting you about orders and customer service; processing and verifying payments; improving the experience of using the site; and meeting legal requirements.

## Sharing data
We do not sell customer data. Necessary data may be shared only with the parties that help us run the store, such as shipping companies and payment service providers, or with official bodies where there is a legal obligation.

## Data protection
We take appropriate measures to protect customer data from unauthorised access or use.

## Cookies
The site may use the cookies necessary to run it and to improve the experience. Any analytics or advertising tools used must be set out in this policy.

## Your rights
You can contact us to ask to review or correct your data, or to ask how it is used, in line with applicable law.

## Contact
For anything about privacy, you can reach us through the official contact channels shown on the site.

Last updated: 30 December 2026', updated_at=now() where slug='privacy';
update pages set body_en='At PIECE we make sure every order arrives in the condition and to the specification shown on the site.

## First: returns and exchanges
The customer may request a return or an exchange in line with the Egyptian Consumer Protection Law, and according to the nature of the product and the cases and exceptions the law sets.

## Second: faulty products
Where there is a manufacturing fault, or a material difference from the agreed specification, the customer may request an exchange or a return in line with the statutory rights. Please contact us as soon as you receive the product, preferably within one day, so that the problem can be examined and settled quickly.

## Third: how to submit a request
Please send the order number, a clear description of the problem, and photos or a video showing the condition of the product.

## Fourth: made-to-order products
The nature of customised products, made to the specification the customer sets, is taken into account, and the relevant legal exceptions apply to them where their conditions are met.

## Fifth: refunds
Refunds are carried out in line with the law, by the payment method and the procedure agreed.

For anything about a return or an exchange, please use the official support channels on the site.', updated_at=now() where slug='returns';
select slug, length(body_ar) ar_len, length(body_en) en_len from pages order by slug;
