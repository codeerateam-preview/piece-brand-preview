-- PIECE seed: categories, attributes, the 22 starter products
begin;
insert into categories (slug,name_en,name_ar,sort) values ('bags','Bags','شنط',0) on conflict (slug) do nothing;
insert into categories (slug,name_en,name_ar,sort) values ('tops','Tops','توبات',10) on conflict (slug) do nothing;
insert into categories (slug,name_en,name_ar,sort) values ('dresses','Dresses','فساتين',20) on conflict (slug) do nothing;
insert into categories (slug,name_en,name_ar,sort) values ('shoes','Shoes','أحذية',30) on conflict (slug) do nothing;
insert into categories (slug,name_en,name_ar,sort) values ('blankets','Blankets','بطانيات',40) on conflict (slug) do nothing;
insert into categories (slug,name_en,name_ar,sort) values ('home','Home','البيت',50) on conflict (slug) do nothing;
insert into categories (slug,name_en,name_ar,sort) values ('accessories','Accessories','إكسسوارات',60) on conflict (slug) do nothing;
insert into categories (slug,name_en,name_ar,sort) values ('gifts','Gifts','هدايا',70) on conflict (slug) do nothing;
insert into attributes (key,label_en,label_ar,type,sort) values ('yarn','Yarn','الخيط','text',0) on conflict (key) do nothing;
insert into attributes (key,label_en,label_ar,type,sort) values ('care','Care','العناية','select',10) on conflict (key) do nothing;
insert into attributes (key,label_en,label_ar,type,sort) values ('fit','Fit','القصّة','text',20) on conflict (key) do nothing;
insert into attributes (key,label_en,label_ar,type,sort) values ('size','Size','المقاس','text',30) on conflict (key) do nothing;
insert into attributes (key,label_en,label_ar,type,sort) values ('color','Colour','اللون','select',40) on conflict (key) do nothing;
insert into attributes (key,label_en,label_ar,type,sort) values ('dimensions','Dimensions','المقاسات','text',50) on conflict (key) do nothing;
insert into attributes (key,label_en,label_ar,type,sort) values ('motif','Motif','الموتيف','text',60) on conflict (key) do nothing;
insert into products (slug,name_en,name_ar,description_en,description_ar,category_id,price,status,is_featured,sort)
values ('p1--sunflower-square-bag','Sunflower Square Bag','شنطة سكوير عبّاد الشمس','Squares joined one by one, each sunflower a small decision. Made to be recognised across a room.','مربعات متجمّعة واحدة واحدة، وكل عبّاد شمس قرار صغير. معمولة تتعرف من آخر أوضة.',
 (select id from categories where slug='bags'),1450,'published',true,0)
on conflict (slug) do nothing;
insert into product_media (product_id,kind,url,sort) select id,'image','assets/p1.jpg',0 from products where slug like 'p1--%';
insert into product_attributes (product_id,attribute_id,value_text) select p.id,a.id,'قطن' from products p, attributes a where p.slug like 'p1--%' and a.key='yarn' on conflict do nothing;
insert into product_attributes (product_id,attribute_id,value_text) select p.id,a.id,'مربعات' from products p, attributes a where p.slug like 'p1--%' and a.key='motif' on conflict do nothing;
insert into product_attributes (product_id,attribute_id,value_text) select p.id,a.id,'غسيل يد بمية باردة' from products p, attributes a where p.slug like 'p1--%' and a.key='care' on conflict do nothing;
insert into product_attributes (product_id,attribute_id,value_text) select p.id,a.id,'Cotton' from products p, attributes a where p.slug like 'p1--%' and a.key='yarn' on conflict do nothing;
insert into product_attributes (product_id,attribute_id,value_text) select p.id,a.id,'Granny square' from products p, attributes a where p.slug like 'p1--%' and a.key='motif' on conflict do nothing;
insert into product_attributes (product_id,attribute_id,value_text) select p.id,a.id,'Hand wash cold' from products p, attributes a where p.slug like 'p1--%' and a.key='care' on conflict do nothing;
insert into products (slug,name_en,name_ar,description_en,description_ar,category_id,price,status,is_featured,sort)
values ('p2--field-tote','Field Tote','شنطة فيلد','A tote that carries the market, the book and the flowers. Two handles, one pocket, no fuss.','شنطة تاخد السوق والكتاب والورد. إيدين وجيب واحد ومن غير كلام كتير.',
 (select id from categories where slug='bags'),1250,'published',true,10)
on conflict (slug) do nothing;
insert into product_media (product_id,kind,url,sort) select id,'image','assets/p2.jpg',0 from products where slug like 'p2--%';
insert into product_attributes (product_id,attribute_id,value_text) select p.id,a.id,'قطن' from products p, attributes a where p.slug like 'p2--%' and a.key='yarn' on conflict do nothing;
insert into product_attributes (product_id,attribute_id,value_text) select p.id,a.id,'قطن' from products p, attributes a where p.slug like 'p2--%' and a.key='yarn' on conflict do nothing;
insert into product_attributes (product_id,attribute_id,value_text) select p.id,a.id,'غسيل يد بمية باردة' from products p, attributes a where p.slug like 'p2--%' and a.key='care' on conflict do nothing;
insert into product_attributes (product_id,attribute_id,value_text) select p.id,a.id,'Cotton' from products p, attributes a where p.slug like 'p2--%' and a.key='yarn' on conflict do nothing;
insert into product_attributes (product_id,attribute_id,value_text) select p.id,a.id,'Cotton' from products p, attributes a where p.slug like 'p2--%' and a.key='yarn' on conflict do nothing;
insert into product_attributes (product_id,attribute_id,value_text) select p.id,a.id,'Hand wash cold' from products p, attributes a where p.slug like 'p2--%' and a.key='care' on conflict do nothing;
insert into products (slug,name_en,name_ar,description_en,description_ar,category_id,price,status,is_featured,sort)
values ('p3--cream-shoulder-bag','Cream Shoulder Bag','شنطة كريم على الكتف','Cream thread worked into a soft crescent that sits on the shoulder and stays there.','خيط كريمي اشتغل على شكل هلال ناعم يقعد على الكتف ويثبت.',
 (select id from categories where slug='bags'),1650,'published',true,20)
on conflict (slug) do nothing;
insert into product_media (product_id,kind,url,sort) select id,'image','assets/p3.jpg',0 from products where slug like 'p3--%';
insert into product_attributes (product_id,attribute_id,value_text) select p.id,a.id,'قطن' from products p, attributes a where p.slug like 'p3--%' and a.key='yarn' on conflict do nothing;
insert into product_attributes (product_id,attribute_id,value_text) select p.id,a.id,'حبل' from products p, attributes a where p.slug like 'p3--%' and a.key='yarn' on conflict do nothing;
insert into product_attributes (product_id,attribute_id,value_text) select p.id,a.id,'غسيل يد بمية باردة' from products p, attributes a where p.slug like 'p3--%' and a.key='care' on conflict do nothing;
insert into product_attributes (product_id,attribute_id,value_text) select p.id,a.id,'Cotton' from products p, attributes a where p.slug like 'p3--%' and a.key='yarn' on conflict do nothing;
insert into product_attributes (product_id,attribute_id,value_text) select p.id,a.id,'Cord' from products p, attributes a where p.slug like 'p3--%' and a.key='yarn' on conflict do nothing;
insert into product_attributes (product_id,attribute_id,value_text) select p.id,a.id,'Hand wash cold' from products p, attributes a where p.slug like 'p3--%' and a.key='care' on conflict do nothing;
insert into products (slug,name_en,name_ar,description_en,description_ar,category_id,price,status,is_featured,sort)
values ('p4--heart-cardigan','Heart Cardigan','كارديجان قلب','A cardigan dotted with hearts, open at the front, warm without weight. The one you keep on the back of the chair.','كارديجان منقّط بالقلوب، مفتوح من قدام، دافي من غير تقل. اللي بيفضل على ظهر الكرسي.',
 (select id from categories where slug='tops'),2400,'published',false,30)
on conflict (slug) do nothing;
insert into product_media (product_id,kind,url,sort) select id,'image','assets/p4.jpg',0 from products where slug like 'p4--%';
insert into product_attributes (product_id,attribute_id,value_text) select p.id,a.id,'قطن' from products p, attributes a where p.slug like 'p4--%' and a.key='yarn' on conflict do nothing;
insert into product_attributes (product_id,attribute_id,value_text) select p.id,a.id,'حافة مضلعة' from products p, attributes a where p.slug like 'p4--%' and a.key='yarn' on conflict do nothing;
insert into product_attributes (product_id,attribute_id,value_text) select p.id,a.id,'غسيل يد بمية باردة' from products p, attributes a where p.slug like 'p4--%' and a.key='care' on conflict do nothing;
insert into product_attributes (product_id,attribute_id,value_text) select p.id,a.id,'Cotton' from products p, attributes a where p.slug like 'p4--%' and a.key='yarn' on conflict do nothing;
insert into product_attributes (product_id,attribute_id,value_text) select p.id,a.id,'Ribbed' from products p, attributes a where p.slug like 'p4--%' and a.key='yarn' on conflict do nothing;
insert into product_attributes (product_id,attribute_id,value_text) select p.id,a.id,'Hand wash cold' from products p, attributes a where p.slug like 'p4--%' and a.key='care' on conflict do nothing;
insert into products (slug,name_en,name_ar,description_en,description_ar,category_id,price,status,is_featured,sort)
values ('p5--cream-crop-top','Cream Crop Top','توب كروب كريمي','Short, soft, and worked in one piece so nothing interrupts the line.','قصير وناعم ومشتغل قطعة واحدة عشان مفيش حاجة تقطع الخط.',
 (select id from categories where slug='tops'),1100,'published',false,40)
on conflict (slug) do nothing;
insert into product_media (product_id,kind,url,sort) select id,'image','assets/p5.jpg',0 from products where slug like 'p5--%';
insert into product_attributes (product_id,attribute_id,value_text) select p.id,a.id,'قطن' from products p, attributes a where p.slug like 'p5--%' and a.key='yarn' on conflict do nothing;
insert into product_attributes (product_id,attribute_id,value_text) select p.id,a.id,'قصير' from products p, attributes a where p.slug like 'p5--%' and a.key='fit' on conflict do nothing;
insert into product_attributes (product_id,attribute_id,value_text) select p.id,a.id,'غسيل يد بمية باردة' from products p, attributes a where p.slug like 'p5--%' and a.key='care' on conflict do nothing;
insert into product_attributes (product_id,attribute_id,value_text) select p.id,a.id,'Cotton' from products p, attributes a where p.slug like 'p5--%' and a.key='yarn' on conflict do nothing;
insert into product_attributes (product_id,attribute_id,value_text) select p.id,a.id,'Cropped' from products p, attributes a where p.slug like 'p5--%' and a.key='fit' on conflict do nothing;
insert into product_attributes (product_id,attribute_id,value_text) select p.id,a.id,'Hand wash cold' from products p, attributes a where p.slug like 'p5--%' and a.key='care' on conflict do nothing;
insert into products (slug,name_en,name_ar,description_en,description_ar,category_id,price,status,is_featured,sort)
values ('p6--sand-vest','Sand Vest','فيست ساند','A long vest in sand wool, pockets low, edges clean. Worn open over everything.','فيست طويل بصوف لون الرمل، جيوب تحت وحواف نضيفة. بيتلبس مفتوح فوق أي حاجة.',
 (select id from categories where slug='tops'),1950,'published',false,50)
on conflict (slug) do nothing;
insert into product_media (product_id,kind,url,sort) select id,'image','assets/p6.jpg',0 from products where slug like 'p6--%';
insert into product_attributes (product_id,attribute_id,value_text) select p.id,a.id,'صوف' from products p, attributes a where p.slug like 'p6--%' and a.key='yarn' on conflict do nothing;
insert into product_attributes (product_id,attribute_id,value_text) select p.id,a.id,'اتنين' from products p, attributes a where p.slug like 'p6--%' and a.key='yarn' on conflict do nothing;
insert into product_attributes (product_id,attribute_id,value_text) select p.id,a.id,'غسيل يد بمية باردة' from products p, attributes a where p.slug like 'p6--%' and a.key='care' on conflict do nothing;
insert into product_attributes (product_id,attribute_id,value_text) select p.id,a.id,'Wool' from products p, attributes a where p.slug like 'p6--%' and a.key='yarn' on conflict do nothing;
insert into product_attributes (product_id,attribute_id,value_text) select p.id,a.id,'Two' from products p, attributes a where p.slug like 'p6--%' and a.key='yarn' on conflict do nothing;
insert into product_attributes (product_id,attribute_id,value_text) select p.id,a.id,'Hand wash cold' from products p, attributes a where p.slug like 'p6--%' and a.key='care' on conflict do nothing;
insert into products (slug,name_en,name_ar,description_en,description_ar,category_id,price,status,is_featured,sort)
values ('p7--fringe-dress','Fringe Dress','فستان شراشيب','A dress that ends in fringe, so every step finishes the sentence.','فستان بينتهي بشراشيب، فكل خطوة تكمّل الجملة.',
 (select id from categories where slug='dresses'),2850,'published',true,60)
on conflict (slug) do nothing;
insert into product_media (product_id,kind,url,sort) select id,'image','assets/p7.jpg',0 from products where slug like 'p7--%';
insert into product_attributes (product_id,attribute_id,value_text) select p.id,a.id,'قطن' from products p, attributes a where p.slug like 'p7--%' and a.key='yarn' on conflict do nothing;
insert into product_attributes (product_id,attribute_id,value_text) select p.id,a.id,'شراشيب' from products p, attributes a where p.slug like 'p7--%' and a.key='yarn' on conflict do nothing;
insert into product_attributes (product_id,attribute_id,value_text) select p.id,a.id,'غسيل يد بمية باردة' from products p, attributes a where p.slug like 'p7--%' and a.key='care' on conflict do nothing;
insert into product_attributes (product_id,attribute_id,value_text) select p.id,a.id,'Cotton' from products p, attributes a where p.slug like 'p7--%' and a.key='yarn' on conflict do nothing;
insert into product_attributes (product_id,attribute_id,value_text) select p.id,a.id,'Fringe' from products p, attributes a where p.slug like 'p7--%' and a.key='yarn' on conflict do nothing;
insert into product_attributes (product_id,attribute_id,value_text) select p.id,a.id,'Hand wash cold' from products p, attributes a where p.slug like 'p7--%' and a.key='care' on conflict do nothing;
insert into products (slug,name_en,name_ar,description_en,description_ar,category_id,price,status,is_featured,sort)
values ('p8--sea-dress','Sea Dress','فستان البحر','Cream stitches, open at the shoulders, made for wind and salt.','غرز كريمي، مفتوح عند الكتفين، معمول للهوا والملح.',
 (select id from categories where slug='dresses'),2600,'published',true,70)
on conflict (slug) do nothing;
insert into product_media (product_id,kind,url,sort) select id,'image','assets/p8.jpg',0 from products where slug like 'p8--%';
insert into product_attributes (product_id,attribute_id,value_text) select p.id,a.id,'قطن' from products p, attributes a where p.slug like 'p8--%' and a.key='yarn' on conflict do nothing;
insert into product_attributes (product_id,attribute_id,value_text) select p.id,a.id,'قطن' from products p, attributes a where p.slug like 'p8--%' and a.key='yarn' on conflict do nothing;
insert into product_attributes (product_id,attribute_id,value_text) select p.id,a.id,'غسيل يد بمية باردة' from products p, attributes a where p.slug like 'p8--%' and a.key='care' on conflict do nothing;
insert into product_attributes (product_id,attribute_id,value_text) select p.id,a.id,'Cotton' from products p, attributes a where p.slug like 'p8--%' and a.key='yarn' on conflict do nothing;
insert into product_attributes (product_id,attribute_id,value_text) select p.id,a.id,'Cotton' from products p, attributes a where p.slug like 'p8--%' and a.key='yarn' on conflict do nothing;
insert into product_attributes (product_id,attribute_id,value_text) select p.id,a.id,'Hand wash cold' from products p, attributes a where p.slug like 'p8--%' and a.key='care' on conflict do nothing;
insert into products (slug,name_en,name_ar,description_en,description_ar,category_id,price,status,is_featured,sort)
values ('p9--first-booties','First Booties','بوتي أول خطوة','Two small booties, soft sole, tied with thread. A first pair for a first walk.','بوتي صغير، نعل طري، مربوط بالخيط. أول جوز لأول مشوار.',
 (select id from categories where slug='shoes'),450,'published',false,80)
on conflict (slug) do nothing;
insert into product_media (product_id,kind,url,sort) select id,'image','assets/p9.jpg',0 from products where slug like 'p9--%';
insert into product_attributes (product_id,attribute_id,value_text) select p.id,a.id,'قطن' from products p, attributes a where p.slug like 'p9--%' and a.key='yarn' on conflict do nothing;
insert into product_attributes (product_id,attribute_id,value_text) select p.id,a.id,'طري' from products p, attributes a where p.slug like 'p9--%' and a.key='yarn' on conflict do nothing;
insert into product_attributes (product_id,attribute_id,value_text) select p.id,a.id,'غسيل يد بمية باردة' from products p, attributes a where p.slug like 'p9--%' and a.key='care' on conflict do nothing;
insert into product_attributes (product_id,attribute_id,value_text) select p.id,a.id,'Cotton' from products p, attributes a where p.slug like 'p9--%' and a.key='yarn' on conflict do nothing;
insert into product_attributes (product_id,attribute_id,value_text) select p.id,a.id,'Soft' from products p, attributes a where p.slug like 'p9--%' and a.key='yarn' on conflict do nothing;
insert into product_attributes (product_id,attribute_id,value_text) select p.id,a.id,'Hand wash cold' from products p, attributes a where p.slug like 'p9--%' and a.key='care' on conflict do nothing;
insert into products (slug,name_en,name_ar,description_en,description_ar,category_id,price,status,is_featured,sort)
values ('p10--blue-knit-throw','Blue Knit Throw','بطانية تريكو أزرق','Chunky stitches in a blue that holds the light. Big enough for two and a nap.','غرز تقيلة بلون أزرق بيمسك النور. كبيرة تكفي اتنين وقيلولة.',
 (select id from categories where slug='blankets'),2900,'published',false,90)
on conflict (slug) do nothing;
insert into product_media (product_id,kind,url,sort) select id,'image','assets/p10.jpg',0 from products where slug like 'p10--%';
insert into product_attributes (product_id,attribute_id,value_text) select p.id,a.id,'صوف تخين' from products p, attributes a where p.slug like 'p10--%' and a.key='yarn' on conflict do nothing;
insert into product_attributes (product_id,attribute_id,value_text) select p.id,a.id,'150 × 200 سم' from products p, attributes a where p.slug like 'p10--%' and a.key='size' on conflict do nothing;
insert into product_attributes (product_id,attribute_id,value_text) select p.id,a.id,'غسيل يد بمية باردة' from products p, attributes a where p.slug like 'p10--%' and a.key='care' on conflict do nothing;
insert into product_attributes (product_id,attribute_id,value_text) select p.id,a.id,'Chunky wool' from products p, attributes a where p.slug like 'p10--%' and a.key='yarn' on conflict do nothing;
insert into product_attributes (product_id,attribute_id,value_text) select p.id,a.id,'150 × 200 cm' from products p, attributes a where p.slug like 'p10--%' and a.key='size' on conflict do nothing;
insert into product_attributes (product_id,attribute_id,value_text) select p.id,a.id,'Hand wash cold' from products p, attributes a where p.slug like 'p10--%' and a.key='care' on conflict do nothing;
insert into products (slug,name_en,name_ar,description_en,description_ar,category_id,price,status,is_featured,sort)
values ('p11--lavender-stripe-blanket','Lavender Stripe Blanket','بطانية خطوط لافندر','Stripes in lavender and cream, wide enough for a chair and long enough for a nap.','خطوط لافندر وكريمي، واسعة تكفي كرسي وطويلة تكفي قيلولة.',
 (select id from categories where slug='blankets'),3200,'published',false,100)
on conflict (slug) do nothing;
insert into product_media (product_id,kind,url,sort) select id,'image','assets/p11.jpg',0 from products where slug like 'p11--%';
insert into product_attributes (product_id,attribute_id,value_text) select p.id,a.id,'قطن' from products p, attributes a where p.slug like 'p11--%' and a.key='yarn' on conflict do nothing;
insert into product_attributes (product_id,attribute_id,value_text) select p.id,a.id,'140 × 190 سم' from products p, attributes a where p.slug like 'p11--%' and a.key='size' on conflict do nothing;
insert into product_attributes (product_id,attribute_id,value_text) select p.id,a.id,'غسيل يد بمية باردة' from products p, attributes a where p.slug like 'p11--%' and a.key='care' on conflict do nothing;
insert into product_attributes (product_id,attribute_id,value_text) select p.id,a.id,'Cotton' from products p, attributes a where p.slug like 'p11--%' and a.key='yarn' on conflict do nothing;
insert into product_attributes (product_id,attribute_id,value_text) select p.id,a.id,'140 × 190 cm' from products p, attributes a where p.slug like 'p11--%' and a.key='size' on conflict do nothing;
insert into product_attributes (product_id,attribute_id,value_text) select p.id,a.id,'Hand wash cold' from products p, attributes a where p.slug like 'p11--%' and a.key='care' on conflict do nothing;
insert into products (slug,name_en,name_ar,description_en,description_ar,category_id,price,status,is_featured,sort)
values ('p12--round-rug','Round Rug','سجادة دايرة','A round rug worked from the middle out, so the pattern grows like a year.','سجادة دائرية بتتشغل من النص لبره، فالرسمة بتكبر زي سنة.',
 (select id from categories where slug='home'),4200,'published',false,110)
on conflict (slug) do nothing;
insert into product_media (product_id,kind,url,sort) select id,'image','assets/p12.jpg',0 from products where slug like 'p12--%';
insert into product_attributes (product_id,attribute_id,value_text) select p.id,a.id,'حبل قطن' from products p, attributes a where p.slug like 'p12--%' and a.key='yarn' on conflict do nothing;
insert into product_attributes (product_id,attribute_id,value_text) select p.id,a.id,'120 سم' from products p, attributes a where p.slug like 'p12--%' and a.key='size' on conflict do nothing;
insert into product_attributes (product_id,attribute_id,value_text) select p.id,a.id,'تنضيف موضعي' from products p, attributes a where p.slug like 'p12--%' and a.key='care' on conflict do nothing;
insert into product_attributes (product_id,attribute_id,value_text) select p.id,a.id,'Cotton cord' from products p, attributes a where p.slug like 'p12--%' and a.key='yarn' on conflict do nothing;
insert into product_attributes (product_id,attribute_id,value_text) select p.id,a.id,'120 cm' from products p, attributes a where p.slug like 'p12--%' and a.key='size' on conflict do nothing;
insert into product_attributes (product_id,attribute_id,value_text) select p.id,a.id,'Spot clean' from products p, attributes a where p.slug like 'p12--%' and a.key='care' on conflict do nothing;
insert into products (slug,name_en,name_ar,description_en,description_ar,category_id,price,status,is_featured,sort)
values ('p13--woven-basket','Woven Basket','سبت مخروط','Holds the yarn, the keys or the bread. Keeps its shape.','بيشيل الخيوط أو المفاتيح أو العيش. ومحافظ على شكله.',
 (select id from categories where slug='home'),950,'published',false,120)
on conflict (slug) do nothing;
insert into product_media (product_id,kind,url,sort) select id,'image','assets/p13.jpg',0 from products where slug like 'p13--%';
insert into product_attributes (product_id,attribute_id,value_text) select p.id,a.id,'حبل ورقي' from products p, attributes a where p.slug like 'p13--%' and a.key='yarn' on conflict do nothing;
insert into product_attributes (product_id,attribute_id,value_text) select p.id,a.id,'28 × 32 سم' from products p, attributes a where p.slug like 'p13--%' and a.key='size' on conflict do nothing;
insert into product_attributes (product_id,attribute_id,value_text) select p.id,a.id,'مسح بقطعة مبلولة' from products p, attributes a where p.slug like 'p13--%' and a.key='care' on conflict do nothing;
insert into product_attributes (product_id,attribute_id,value_text) select p.id,a.id,'Paper cord' from products p, attributes a where p.slug like 'p13--%' and a.key='yarn' on conflict do nothing;
insert into product_attributes (product_id,attribute_id,value_text) select p.id,a.id,'28 × 32 cm' from products p, attributes a where p.slug like 'p13--%' and a.key='size' on conflict do nothing;
insert into product_attributes (product_id,attribute_id,value_text) select p.id,a.id,'Wipe clean' from products p, attributes a where p.slug like 'p13--%' and a.key='care' on conflict do nothing;
insert into products (slug,name_en,name_ar,description_en,description_ar,category_id,price,status,is_featured,sort)
values ('p14--textured-cushion','Textured Cushion','كوشن بارز','One cushion, a hundred small stitches. The kind you notice with your hand first.','كوشن واحد وفيه مية غرزة صغيرة. النوع اللي بتحسّه بإيدك الأول.',
 (select id from categories where slug='home'),780,'published',false,130)
on conflict (slug) do nothing;
insert into product_media (product_id,kind,url,sort) select id,'image','assets/p14.jpg',0 from products where slug like 'p14--%';
insert into product_attributes (product_id,attribute_id,value_text) select p.id,a.id,'قطن' from products p, attributes a where p.slug like 'p14--%' and a.key='yarn' on conflict do nothing;
insert into product_attributes (product_id,attribute_id,value_text) select p.id,a.id,'45 × 45 سم' from products p, attributes a where p.slug like 'p14--%' and a.key='size' on conflict do nothing;
insert into product_attributes (product_id,attribute_id,value_text) select p.id,a.id,'غسيل يد بمية باردة' from products p, attributes a where p.slug like 'p14--%' and a.key='care' on conflict do nothing;
insert into product_attributes (product_id,attribute_id,value_text) select p.id,a.id,'Cotton' from products p, attributes a where p.slug like 'p14--%' and a.key='yarn' on conflict do nothing;
insert into product_attributes (product_id,attribute_id,value_text) select p.id,a.id,'45 × 45 cm' from products p, attributes a where p.slug like 'p14--%' and a.key='size' on conflict do nothing;
insert into product_attributes (product_id,attribute_id,value_text) select p.id,a.id,'Hand wash cold' from products p, attributes a where p.slug like 'p14--%' and a.key='care' on conflict do nothing;
insert into products (slug,name_en,name_ar,description_en,description_ar,category_id,price,status,is_featured,sort)
values ('p15--plant-hanger','Plant Hanger','علاقة زرع','Three cords, one knot, and the plant gets the window.','تلات حبال وعقدة واحدة، والنبات ياخد الشباك.',
 (select id from categories where slug='home'),520,'published',false,140)
on conflict (slug) do nothing;
insert into product_media (product_id,kind,url,sort) select id,'image','assets/p15.jpg',0 from products where slug like 'p15--%';
insert into product_attributes (product_id,attribute_id,value_text) select p.id,a.id,'حبل قطن' from products p, attributes a where p.slug like 'p15--%' and a.key='yarn' on conflict do nothing;
insert into product_attributes (product_id,attribute_id,value_text) select p.id,a.id,'90 سم' from products p, attributes a where p.slug like 'p15--%' and a.key='size' on conflict do nothing;
insert into product_attributes (product_id,attribute_id,value_text) select p.id,a.id,'مسح بقطعة مبلولة' from products p, attributes a where p.slug like 'p15--%' and a.key='care' on conflict do nothing;
insert into product_attributes (product_id,attribute_id,value_text) select p.id,a.id,'Cotton cord' from products p, attributes a where p.slug like 'p15--%' and a.key='yarn' on conflict do nothing;
insert into product_attributes (product_id,attribute_id,value_text) select p.id,a.id,'90 cm' from products p, attributes a where p.slug like 'p15--%' and a.key='size' on conflict do nothing;
insert into product_attributes (product_id,attribute_id,value_text) select p.id,a.id,'Wipe clean' from products p, attributes a where p.slug like 'p15--%' and a.key='care' on conflict do nothing;
insert into products (slug,name_en,name_ar,description_en,description_ar,category_id,price,status,is_featured,sort)
values ('p16--sun-hat','Sun Hat','قبعة شمس','Wide brim, open stitch, shade that travels with you.','حافة واسعة وغرزة مفتوحة، وظل يمشي معاكي.',
 (select id from categories where slug='accessories'),890,'published',false,150)
on conflict (slug) do nothing;
insert into product_media (product_id,kind,url,sort) select id,'image','assets/p16.jpg',0 from products where slug like 'p16--%';
insert into product_attributes (product_id,attribute_id,value_text) select p.id,a.id,'قطن' from products p, attributes a where p.slug like 'p16--%' and a.key='yarn' on conflict do nothing;
insert into product_attributes (product_id,attribute_id,value_text) select p.id,a.id,'واسعة' from products p, attributes a where p.slug like 'p16--%' and a.key='yarn' on conflict do nothing;
insert into product_attributes (product_id,attribute_id,value_text) select p.id,a.id,'تنضيف موضعي' from products p, attributes a where p.slug like 'p16--%' and a.key='care' on conflict do nothing;
insert into product_attributes (product_id,attribute_id,value_text) select p.id,a.id,'Cotton' from products p, attributes a where p.slug like 'p16--%' and a.key='yarn' on conflict do nothing;
insert into product_attributes (product_id,attribute_id,value_text) select p.id,a.id,'Wide' from products p, attributes a where p.slug like 'p16--%' and a.key='yarn' on conflict do nothing;
insert into product_attributes (product_id,attribute_id,value_text) select p.id,a.id,'Spot clean' from products p, attributes a where p.slug like 'p16--%' and a.key='care' on conflict do nothing;
insert into products (slug,name_en,name_ar,description_en,description_ar,category_id,price,status,is_featured,sort)
values ('p17--yellow-bucket-hat','Yellow Bucket Hat','بكت هات أصفر','A bucket hat in yellow and cream, worked close so it keeps its shape.','بكت هات أصفر وكريمي، مشتغل ضيق عشان يحافظ على شكله.',
 (select id from categories where slug='accessories'),860,'published',false,160)
on conflict (slug) do nothing;
insert into product_media (product_id,kind,url,sort) select id,'image','assets/p17.jpg',0 from products where slug like 'p17--%';
insert into product_attributes (product_id,attribute_id,value_text) select p.id,a.id,'M' from products p, attributes a where p.slug like 'p17--%' and a.key='yarn' on conflict do nothing;
insert into product_attributes (product_id,attribute_id,value_text) select p.id,a.id,'قطن' from products p, attributes a where p.slug like 'p17--%' and a.key='yarn' on conflict do nothing;
insert into product_attributes (product_id,attribute_id,value_text) select p.id,a.id,'ضيقة' from products p, attributes a where p.slug like 'p17--%' and a.key='yarn' on conflict do nothing;
insert into product_attributes (product_id,attribute_id,value_text) select p.id,a.id,'غسيل يد بمية باردة' from products p, attributes a where p.slug like 'p17--%' and a.key='care' on conflict do nothing;
insert into product_attributes (product_id,attribute_id,value_text) select p.id,a.id,'Cotton' from products p, attributes a where p.slug like 'p17--%' and a.key='yarn' on conflict do nothing;
insert into product_attributes (product_id,attribute_id,value_text) select p.id,a.id,'Close' from products p, attributes a where p.slug like 'p17--%' and a.key='yarn' on conflict do nothing;
insert into product_attributes (product_id,attribute_id,value_text) select p.id,a.id,'Hand wash cold' from products p, attributes a where p.slug like 'p17--%' and a.key='care' on conflict do nothing;
insert into products (slug,name_en,name_ar,description_en,description_ar,category_id,price,status,is_featured,sort)
values ('p18--wool-mittens','Wool Mittens','جوانتي صوف','Two mittens, one pair of hands warm. Worked tight at the wrist.','جوانتين، وإيد دافية. مشتغل محكم عند الرسغ.',
 (select id from categories where slug='accessories'),560,'published',false,170)
on conflict (slug) do nothing;
insert into product_media (product_id,kind,url,sort) select id,'image','assets/p18.jpg',0 from products where slug like 'p18--%';
insert into product_attributes (product_id,attribute_id,value_text) select p.id,a.id,'صوف' from products p, attributes a where p.slug like 'p18--%' and a.key='yarn' on conflict do nothing;
insert into product_attributes (product_id,attribute_id,value_text) select p.id,a.id,'قطن' from products p, attributes a where p.slug like 'p18--%' and a.key='yarn' on conflict do nothing;
insert into product_attributes (product_id,attribute_id,value_text) select p.id,a.id,'غسيل يد بمية باردة' from products p, attributes a where p.slug like 'p18--%' and a.key='care' on conflict do nothing;
insert into product_attributes (product_id,attribute_id,value_text) select p.id,a.id,'Wool' from products p, attributes a where p.slug like 'p18--%' and a.key='yarn' on conflict do nothing;
insert into product_attributes (product_id,attribute_id,value_text) select p.id,a.id,'Cotton' from products p, attributes a where p.slug like 'p18--%' and a.key='yarn' on conflict do nothing;
insert into product_attributes (product_id,attribute_id,value_text) select p.id,a.id,'Hand wash cold' from products p, attributes a where p.slug like 'p18--%' and a.key='care' on conflict do nothing;
insert into products (slug,name_en,name_ar,description_en,description_ar,category_id,price,status,is_featured,sort)
values ('p19--cat-plush','Cat Plush','قط عرايس','A cat that sits where you put it and never asks for anything.','قط بيقعد مكان ما تحطيه ومش بيطلب حاجة.',
 (select id from categories where slug='gifts'),650,'published',true,180)
on conflict (slug) do nothing;
insert into product_media (product_id,kind,url,sort) select id,'image','assets/p19.jpg',0 from products where slug like 'p19--%';
insert into product_attributes (product_id,attribute_id,value_text) select p.id,a.id,'قطن' from products p, attributes a where p.slug like 'p19--%' and a.key='yarn' on conflict do nothing;
insert into product_attributes (product_id,attribute_id,value_text) select p.id,a.id,'حشو بوليستر' from products p, attributes a where p.slug like 'p19--%' and a.key='yarn' on conflict do nothing;
insert into product_attributes (product_id,attribute_id,value_text) select p.id,a.id,'غسيل يد بمية باردة' from products p, attributes a where p.slug like 'p19--%' and a.key='care' on conflict do nothing;
insert into product_attributes (product_id,attribute_id,value_text) select p.id,a.id,'Cotton' from products p, attributes a where p.slug like 'p19--%' and a.key='yarn' on conflict do nothing;
insert into product_attributes (product_id,attribute_id,value_text) select p.id,a.id,'Polyester' from products p, attributes a where p.slug like 'p19--%' and a.key='yarn' on conflict do nothing;
insert into product_attributes (product_id,attribute_id,value_text) select p.id,a.id,'Hand wash cold' from products p, attributes a where p.slug like 'p19--%' and a.key='care' on conflict do nothing;
insert into products (slug,name_en,name_ar,description_en,description_ar,category_id,price,status,is_featured,sort)
values ('p20--doll-basket','Doll Basket','سبت عرايس','A basket of small friends, each one made to be given away.','سبت أصحاب صغيرين، كل واحد معمول عشان يتوهب.',
 (select id from categories where slug='gifts'),1400,'published',true,190)
on conflict (slug) do nothing;
insert into product_media (product_id,kind,url,sort) select id,'image','assets/p20.jpg',0 from products where slug like 'p20--%';
insert into product_attributes (product_id,attribute_id,value_text) select p.id,a.id,'قطن' from products p, attributes a where p.slug like 'p20--%' and a.key='yarn' on conflict do nothing;
insert into product_attributes (product_id,attribute_id,value_text) select p.id,a.id,'خمس عرايس' from products p, attributes a where p.slug like 'p20--%' and a.key='yarn' on conflict do nothing;
insert into product_attributes (product_id,attribute_id,value_text) select p.id,a.id,'غسيل يد بمية باردة' from products p, attributes a where p.slug like 'p20--%' and a.key='care' on conflict do nothing;
insert into product_attributes (product_id,attribute_id,value_text) select p.id,a.id,'Cotton' from products p, attributes a where p.slug like 'p20--%' and a.key='yarn' on conflict do nothing;
insert into product_attributes (product_id,attribute_id,value_text) select p.id,a.id,'Five dolls' from products p, attributes a where p.slug like 'p20--%' and a.key='yarn' on conflict do nothing;
insert into product_attributes (product_id,attribute_id,value_text) select p.id,a.id,'Hand wash cold' from products p, attributes a where p.slug like 'p20--%' and a.key='care' on conflict do nothing;
insert into products (slug,name_en,name_ar,description_en,description_ar,category_id,price,status,is_featured,sort)
values ('p21--bunny-doll','Bunny Doll','أرنب عرايس','Long ears, blue overalls, one steady look. Made for small hands.','ودان طويلة وأفرول أزرق ونظرة ثابتة. معمول لإيدين صغيرة.',
 (select id from categories where slug='gifts'),720,'published',true,200)
on conflict (slug) do nothing;
insert into product_media (product_id,kind,url,sort) select id,'image','assets/p21.jpg',0 from products where slug like 'p21--%';
insert into product_attributes (product_id,attribute_id,value_text) select p.id,a.id,'قطن' from products p, attributes a where p.slug like 'p21--%' and a.key='yarn' on conflict do nothing;
insert into product_attributes (product_id,attribute_id,value_text) select p.id,a.id,'حشو بوليستر' from products p, attributes a where p.slug like 'p21--%' and a.key='yarn' on conflict do nothing;
insert into product_attributes (product_id,attribute_id,value_text) select p.id,a.id,'غسيل يد بمية باردة' from products p, attributes a where p.slug like 'p21--%' and a.key='care' on conflict do nothing;
insert into product_attributes (product_id,attribute_id,value_text) select p.id,a.id,'Cotton' from products p, attributes a where p.slug like 'p21--%' and a.key='yarn' on conflict do nothing;
insert into product_attributes (product_id,attribute_id,value_text) select p.id,a.id,'Polyester' from products p, attributes a where p.slug like 'p21--%' and a.key='yarn' on conflict do nothing;
insert into product_attributes (product_id,attribute_id,value_text) select p.id,a.id,'Hand wash cold' from products p, attributes a where p.slug like 'p21--%' and a.key='care' on conflict do nothing;
insert into products (slug,name_en,name_ar,description_en,description_ar,category_id,price,status,is_featured,sort)
values ('p22--sunflower-keychain','Sunflower Keychain','ميدالية عبّاد شمس','A sunflower for the keys, so you find them at the bottom of the bag.','عبّاد شمس للمفاتيح، عشان تلاقيهم في قاع الشنطة.',
 (select id from categories where slug='gifts'),180,'published',true,210)
on conflict (slug) do nothing;
insert into product_media (product_id,kind,url,sort) select id,'image','assets/p22.jpg',0 from products where slug like 'p22--%';
insert into product_attributes (product_id,attribute_id,value_text) select p.id,a.id,'قطن' from products p, attributes a where p.slug like 'p22--%' and a.key='yarn' on conflict do nothing;
insert into product_attributes (product_id,attribute_id,value_text) select p.id,a.id,'معدن' from products p, attributes a where p.slug like 'p22--%' and a.key='yarn' on conflict do nothing;
insert into product_attributes (product_id,attribute_id,value_text) select p.id,a.id,'مسح بقطعة مبلولة' from products p, attributes a where p.slug like 'p22--%' and a.key='care' on conflict do nothing;
insert into product_attributes (product_id,attribute_id,value_text) select p.id,a.id,'Cotton' from products p, attributes a where p.slug like 'p22--%' and a.key='yarn' on conflict do nothing;
insert into product_attributes (product_id,attribute_id,value_text) select p.id,a.id,'Metal' from products p, attributes a where p.slug like 'p22--%' and a.key='yarn' on conflict do nothing;
insert into product_attributes (product_id,attribute_id,value_text) select p.id,a.id,'Wipe clean' from products p, attributes a where p.slug like 'p22--%' and a.key='care' on conflict do nothing;
commit;
