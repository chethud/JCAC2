insert into content (kind,title,slug,image,body,category,position) values ('slides','Spaces for Expression','spaces-for-expression','/images/7.webp','','','0') on conflict(kind,slug) do nothing;
insert into content (kind,title,slug,image,body,category,position) values ('slides','The Art of Movement','the-art-of-movement','/images/50.webp','','','1') on conflict(kind,slug) do nothing;
insert into content (kind,title,slug,image,body,category,position) values ('slides','The Sound of Heritage','the-sound-of-heritage','/images/36.webp','','','2') on conflict(kind,slug) do nothing;
insert into content (kind,title,slug,image,body,category,position) values ('slides','Creative Encounters','creative-encounters','/images/41.webp','','','3') on conflict(kind,slug) do nothing;
insert into content (kind,title,slug,image,body,category,position) values ('pages','A Home for Art. A Space for Culture.','about','/images/7.webp','Jagannatha Centre for Art & Culture brings artists, students and audiences together in Mysuru. At Aaroha Academy, weekly classes carry musical and dance traditions forward. On stage and in workshops, visitors can experience the arts together.','The JCAC Experience','4') on conflict(kind,slug) do nothing;
insert into content (kind,title,slug,image,body,category,position) values ('pages','Dr. M Jagannath Shenoi','about/founder','/images/2.webp','“It is with immense joy and pride that I dedicate the JCAC Jagannatha Centre for Art and Culture to our Mysuru.”','Managing Partner, Mangalore Ganesh Beedi Works · Chairman, Silent Shores Resorts & Spa','5') on conflict(kind,slug) do nothing;
insert into content (kind,title,slug,image,body,category,position) values ('pages','Vision & Mission','about/vision','/images/45.webp','The founder envisions a closer community through the arts. The centre supports this purpose by making space for creative practice, teaching and public performances.','Our vision','6') on conflict(kind,slug) do nothing;
insert into content (kind,title,slug,image,body,category,position) values ('courses','Kathak','kathak','/images/30.webp','Vid. Mysore B Nagaraj
Age 8+ · Saturday & Sunday · 6:30–8:30 am or 4–6 pm
₹2,500 monthly, conditions apply. Contact Aaroha for availability.','Dance','7') on conflict(kind,slug) do nothing;
insert into content (kind,title,slug,image,body,category,position) values ('courses','Bharatanatyam','bharatanatyam','/images/27.webp','Dr. Kripa Phadke
Age 6+ · Wednesday & Thursday · 3:30–4:30 pm (homemakers) or 5–6 pm
₹2,500 monthly, conditions apply. Contact Aaroha for availability.','Dance','8') on conflict(kind,slug) do nothing;
insert into content (kind,title,slug,image,body,category,position) values ('courses','Hindustani Vocal','hindustani-vocal','/images/29.webp','Vid. Nithin Rajaram Shastry
Age 8+ · Monday & Thursday · 5–6 pm
₹2,500 monthly, conditions apply. Contact Aaroha for availability.','Music','9') on conflict(kind,slug) do nothing;
insert into content (kind,title,slug,image,body,category,position) values ('courses','Carnatic Vocal','carnatic-vocal','/images/34.webp','Vid. N R Prashanth
Age 8+ · Monday & Thursday · 5–6 pm
₹2,500 monthly, conditions apply. Contact Aaroha for availability.','Music','10') on conflict(kind,slug) do nothing;
insert into content (kind,title,slug,image,body,category,position) values ('courses','Sugama Sangeet','sugama-sangeet','/images/32.webp','Vid. Sunitha Chandrakumar
Age 8+ · Tuesday · 5:30–6:30 pm
₹1,750 monthly, conditions apply. Contact Aaroha for availability.','Music','11') on conflict(kind,slug) do nothing;
insert into content (kind,title,slug,image,body,category,position) values ('courses','Flute','flute','/images/28.webp','Vid. Samrudh K S
Age 6+ · Tuesday & Friday · 5–6 pm
₹2,500 monthly, conditions apply. Contact Aaroha for availability.','Music','12') on conflict(kind,slug) do nothing;
insert into content (kind,title,slug,image,body,category,position) values ('courses','Tabla','tabla','/images/33.webp','Pt. Ramesh Dhannur
Age 8+ · Monday & Thursday · 5–6 pm
₹2,500 monthly, conditions apply. Contact Aaroha for availability.','Music','13') on conflict(kind,slug) do nothing;
insert into content (kind,title,slug,image,body,category,position) values ('courses','Keyboard','keyboard','/images/31.webp','Faculty to be confirmed
Age 5+ · Sunday · 4–6 pm
₹2,500 monthly, conditions apply. Contact Aaroha for availability.','Music','14') on conflict(kind,slug) do nothing;
insert into content (kind,title,slug,image,body,category,position) values ('spaces','Vedika Auditorium','vedika-auditorium','/images/13.webp','An indoor stage for music and theatre at the centre.','Indoor stage','15') on conflict(kind,slug) do nothing;
insert into content (kind,title,slug,image,body,category,position) values ('spaces','Amphitheatre','amphitheatre','/images/19.webp','A stepped outdoor space where audiences gather around the performers.','Open air','16') on conflict(kind,slug) do nothing;
insert into content (kind,title,slug,image,body,category,position) values ('spaces','Arterra Cafe','arterra-cafe','/images/51.webp','A place to meet over coffee between classes and performances.','Café','17') on conflict(kind,slug) do nothing;
insert into content (kind,title,slug,image,body,category,position) values ('festivals','Uttarayana','uttarayana','/images/45.webp','23–27 January 2026 · The programme brought the community together for a drum jam.','Festival archive','18') on conflict(kind,slug) do nothing;
insert into content (kind,title,slug,image,body,category,position) values ('exhibitions','Temple of Light','temple-of-light','/images/37.webp','Architectural drawings by Peter Rich, exhibited at JCAC.','Exhibition archive','19') on conflict(kind,slug) do nothing;
insert into content (kind,title,slug,image,body,category,position) values ('pages','Privacy Policy','privacy-policy','/images/22.webp','Submitted details are stored in Supabase for authorised administrators to handle your request, registration or newsletter subscription. Contact the centre to request correction, deletion or withdrawal. The map on the contact page connects to Google.','JCAC','20') on conflict(kind,slug) do nothing;
insert into content (kind,title,slug,image,body,category,position) values ('pages','Terms & Conditions','terms-and-conditions','/images/21.webp','Please confirm fees and availability with JCAC. Enquiries do not reserve a place. External booking providers manage their own terms. Obtain permission before reusing photographs.','JCAC','21') on conflict(kind,slug) do nothing;
insert into content (kind,title,slug,image,body,category,position) values ('workshops','Ballet workshop','ballet-workshop','/images/40.webp','From the JCAC gallery · Past workshop. Registration closed.','Workshop archive','22') on conflict(kind,slug) do nothing;
insert into content (kind,title,slug,image,body,category,position) values ('workshops','Bharatanatyam workshop','bharatanatyam-workshop','/images/47.webp','From the JCAC gallery · Past workshop. Registration closed.','Workshop archive','23') on conflict(kind,slug) do nothing;
insert into content (kind,title,slug,image,body,category,position) values ('workshops','Children’s theatre workshop','children-s-theatre-workshop','/images/41.webp','From the JCAC gallery · Past workshop. Registration closed.','Workshop archive','24') on conflict(kind,slug) do nothing;
insert into content (kind,title,slug,image,body,category,position) values ('workshops','Pichwai painting workshop','pichwai-painting-workshop','/images/52.webp','From the JCAC gallery · Past workshop. Registration closed.','Workshop archive','25') on conflict(kind,slug) do nothing;
insert into content (kind,title,slug,image,body,category,position) values ('workshops','Creative learning with Bram Studio','creative-learning-with-bram-studio','/images/38.webp','From the JCAC gallery · Past workshop. Registration closed.','Workshop archive','26') on conflict(kind,slug) do nothing;
insert into content (kind,title,slug,image,body,category,position,starts,booking) values ('events','Uttarayana 2026','uttarayana','/images/45.webp','JCAC · A celebration of the arts in Mysuru.','Festivals','27','2026-01-23T00:00:00+05:30','closed') on conflict(kind,slug) do nothing;
insert into content (kind,title,slug,image,body,category,position,starts,booking) values ('events','World Music Day Celebration','world-music-day','/images/13.webp','21 June 2025 · Auditorium','Music','28','2025-06-21T00:00:00+05:30','closed') on conflict(kind,slug) do nothing;
insert into content (kind,title,slug,image,body,category,position) values ('gallery','Aaroha Kathak class','aaroha-kathak-class','/images/50.webp','','Dance','29') on conflict(kind,slug) do nothing;
insert into content (kind,title,slug,image,body,category,position) values ('gallery','Ananya Prasad on rowing','ananya-prasad-on-rowing','/images/39.webp','','Theatre','30') on conflict(kind,slug) do nothing;
insert into content (kind,title,slug,image,body,category,position) values ('gallery','Arterra Cafe','arterra-cafe','/images/51.webp','','Architecture','31') on conflict(kind,slug) do nothing;
insert into content (kind,title,slug,image,body,category,position) values ('gallery','Ballet workshop','ballet-workshop','/images/40.webp','','Workshops','32') on conflict(kind,slug) do nothing;
insert into content (kind,title,slug,image,body,category,position) values ('gallery','Bharatanatyam workshop','bharatanatyam-workshop','/images/47.webp','','Dance','33') on conflict(kind,slug) do nothing;
insert into content (kind,title,slug,image,body,category,position) values ('gallery','Children’s theatre workshop','children-s-theatre-workshop','/images/41.webp','','Theatre','34') on conflict(kind,slug) do nothing;
insert into content (kind,title,slug,image,body,category,position) values ('gallery','Uttarayana drum jam','uttarayana-drum-jam','/images/45.webp','','Festivals','35') on conflict(kind,slug) do nothing;
insert into content (kind,title,slug,image,body,category,position) values ('gallery','Pt. Venkatesh Kumar in concert','pt-venkatesh-kumar-in-concert','/images/49.webp','','Music','36') on conflict(kind,slug) do nothing;
insert into content (kind,title,slug,image,body,category,position) values ('gallery','Kala Saptami · Carnatic music','kala-saptami-carnatic-music','/images/44.webp','','Music','37') on conflict(kind,slug) do nothing;
insert into content (kind,title,slug,image,body,category,position) values ('gallery','Kala Saptami · Kathakali','kala-saptami-kathakali','/images/48.webp','','Festivals','38') on conflict(kind,slug) do nothing;
insert into content (kind,title,slug,image,body,category,position) values ('gallery','Piano jam with Frank Herrgott','piano-jam-with-frank-herrgott','/images/35.webp','','Music','39') on conflict(kind,slug) do nothing;
insert into content (kind,title,slug,image,body,category,position) values ('gallery','Pichwai painting workshop','pichwai-painting-workshop','/images/52.webp','','Workshops','40') on conflict(kind,slug) do nothing;
insert into content (kind,title,slug,image,body,category,position) values ('gallery','Sanjyotha School of Music','sanjyotha-school-of-music','/images/36.webp','','Music','41') on conflict(kind,slug) do nothing;
insert into content (kind,title,slug,image,body,category,position) values ('gallery','Savirada Sharanavva','savirada-sharanavva','/images/46.webp','','Theatre','42') on conflict(kind,slug) do nothing;
insert into content (kind,title,slug,image,body,category,position) values ('gallery','Temple of Light · Peter Rich','temple-of-light-peter-rich','/images/37.webp','','Exhibitions','43') on conflict(kind,slug) do nothing;
insert into content (kind,title,slug,image,body,category,position) values ('gallery','Vedika Auditorium','vedika-auditorium','/images/13.webp','','Architecture','44') on conflict(kind,slug) do nothing;
insert into content (kind,title,slug,image,body,category,position) values ('gallery','METF Annual Festival','metf-annual-festival','/images/42.webp','','Festivals','45') on conflict(kind,slug) do nothing;
insert into content (kind,title,slug,image,body,category,position) values ('gallery','Creative learning with Bram Studio','creative-learning-with-bram-studio','/images/38.webp','','Workshops','46') on conflict(kind,slug) do nothing;
insert into content (kind,title,slug,image,body,category,position) values ('gallery','Sculpture at JCAC','sculpture-at-jcac','/images/22.webp','','Architecture','47') on conflict(kind,slug) do nothing;
insert into content (kind,title,slug,image,body,category,position) values ('gallery','JCAC Mysuru','jcac-mysuru','/images/21.webp','','Architecture','48') on conflict(kind,slug) do nothing;