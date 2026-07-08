(function ($) {
    "use strict";

    // Spinner
    var spinner = function () {
        setTimeout(function () {
            if ($('#spinner').length > 0) {
                $('#spinner').removeClass('show');
            }
        }, 500);
    };
    spinner(0);
    
    // Back to top button
    $(window).scroll(function () {
        if ($(this).scrollTop() > 300) {
            $('.back-to-top').fadeIn('slow');
        } else {
            $('.back-to-top').fadeOut('slow');
        }
    });
    $('.back-to-top').click(function () {
        $('html, body').animate({scrollTop: 0}, 1500, 'easeInOutExpo');
        return false;
    });

    // All counter
    $('[data-toggle="counter-up"]').counterUp({
        delay: 10,
        time: 2000
    });

    // Testimonial carousel
    $(".testimonial-carousel-1").owlCarousel({
        loop: true,
        dots: false,
        margin: 25,
        autoplay: true,
        slideTransition: 'linear',
        autoplayTimeout: 0,
        autoplaySpeed: 10000,
        autoplayHoverPause: false,
        responsive: {
            0:{ items:1 },
            575:{ items:1 },
            767:{ items:2 },
            991:{ items:3 }
        }
    });

    $(".testimonial-carousel-2").owlCarousel({
        loop: true,
        dots: false,
        rtl: true,
        margin: 25,
        autoplay: true,
        slideTransition: 'linear',
        autoplayTimeout: 0,
        autoplaySpeed: 10000,
        autoplayHoverPause: false,
        responsive: {
            0:{ items:1 },
            575:{ items:1 },
            767:{ items:2 },
            991:{ items:3 }
        }
    });

    // Welcome text appearing one by one
    // const text = "Hello नमस्ते নমস্কার";
    const text = "Welcome नमस्ते স্বাগতম";
    const words = text.split(" ");
    const container = document.getElementById("welcomeText");

    if (container) {
        let i = 0;
        let span = document.createElement("span");
        container.appendChild(span);

        function showWord() {
            span.style.opacity = 0;
            setTimeout(() => {
                span.textContent = words[i];
                span.style.opacity = 1;
                i = (i + 1) % words.length;
            }, 500);
            setTimeout(showWord, 2000);
        }
        showWord();
    }

    // Contact Form and Booking Form (EmailJS)
    const emailScript = document.createElement("script");
    emailScript.src = "https://cdn.jsdelivr.net/npm/@emailjs/browser@4/dist/email.min.js";
    document.body.appendChild(emailScript);

    emailScript.onload = function() {
        emailjs.init("yK05HWI-mGZX3_ThD"); // Replace with your EmailJS public key

        const contactForm = document.getElementById("contactForm");
        const bookingForm = document.getElementById("bookingForm");

        // Get local date & time in readable format
        const now = new Date();
        const formattedDateTime = now.toLocaleString('en-IN', {
            timeZone: 'Asia/Kolkata',
            dateStyle: 'medium',
            timeStyle: 'short'
        });

        // CONTACT FORM
        if (contactForm) {
            const contactMessage = document.getElementById("contactMessage");
            contactForm.addEventListener("submit", function(e) {
                e.preventDefault();

                const from_name = document.getElementById("name").value.trim();
                const from_email = document.getElementById("email_contact").value.trim();
                const message = document.getElementById("message").value.trim();

                if (!from_name || !from_email || !message) {
                    showMessage("Please fill in all the required fields before submitting.", "warning");
                    return;
                }

                emailjs.send("service_cd7igki", "template_0wuvdt6", {
                    from_name,
                    from_email,
                    time: `${formattedDateTime}`,
                    subject: `Support E-Mail`,
                    message
                })
                .then(() => {
                    showMessage("Thank you! Your message has been sent successfully.", "success");
                    contactForm.reset();
                })
                .catch(() => {
                    showMessage("Oops! Something went wrong. Please try again later.", "danger");
                });

                function showMessage(msg, type) {
                    contactMessage.innerHTML = `
                        <div class="alert alert-${type} fade show d-inline-block px-4 py-2 rounded-pill" role="alert">
                            ${msg}
                        </div>`;
                    setTimeout(() => (contactMessage.innerHTML = ""), 5000);
                }
            });
        }

        // BOOKING FORM
        if (bookingForm) {
            const bookingMessage = document.getElementById("bookingMessage");
            bookingForm.addEventListener("submit", function(e) {
                e.preventDefault();

                const first_name = document.getElementById("first_name").value.trim();
                const last_name = document.getElementById("last_name").value.trim();
                const contact = document.getElementById("contact").value.trim();
                const email = document.getElementById("email_booking").value.trim();
                const event_date = document.getElementById("event_date").value.trim();
                const service_type = document.getElementById("service_type").value.trim();
                const event_type = document.getElementById("event_type").value.trim();
                const guest_count = document.getElementById("guest_count").value.trim();
                const food_pref = document.getElementById("food_pref").value.trim();

                if (!first_name || !last_name || !contact || !email || !event_date || !service_type || !event_type || !guest_count) {
                    showMessage("Please fill in all the required fields before submitting.", "warning");
                    return;
                }

                emailjs.send("service_cd7igki", "template_3ch4w0b", {
                    from_name: `${first_name} ${last_name}`,
                    from_email: email,
                    contact,
                    event_date,
                    service_type,
                    event_type,
                    guest_count,
                    food_pref,
                    time: `${formattedDateTime}`,
                    subject: `Booking Enquiry`
                })
                .then(() => {
                    showMessage("Thank you! Your booking enquiry has been sent successfully.", "success");
                    bookingForm.reset();
                })
                .catch(() => {
                    showMessage("Oops! Something went wrong. Please try again later.", "danger");
                });

                function showMessage(msg, type) {
                    bookingMessage.innerHTML = `
                        <div class="alert alert-${type} fade show d-inline-block px-4 py-2 rounded-pill" role="alert">
                            ${msg}
                        </div>`;
                    setTimeout(() => (bookingMessage.innerHTML = ""), 5000);
                }
            });
        }
    }


    // Home page Blogs 
    document.addEventListener("DOMContentLoaded", function() {
    const blogs = {
        1: {
            title: "The soul of South Indian Cuisine",
            content:
             `
                <p>
                South Indian cuisine is a harmony of simplicity, flavor, and tradition. Every dish tells a story — of coastal breezes, 
                temple kitchens, and age-old family recipes passed down through generations. From the coconut-fragrant dishes of Kerala to the fiery curries of Andhra, 
                from Tamil Nadu’s crispy dosas to Karnataka’s comforting bisi bele bath, the food of the South is a celebration of balance and soul.
                </p>

                <p>
                A Symphony of Coconut and Spices
                <br/>
                Coconut is the heart of South Indian cooking — grated, ground, or drizzled as oil. The region’s spices — mustard seeds, 
                curry leaves, tamarind, and asafoetida — create layers of aroma and warmth. 
                Whether it’s the soothing avial, spicy chettinad curry, or tangy sambar, every bite awakens 
                the senses with freshness and depth.                
                </p>

                <p>
                Rice, the Soul of Every Meal
                <br/>
                If wheat defines the North, rice defines the South. It’s more than just food — it’s comfort. Soft idlis, crisp dosas, 
                fluffy appams, and lemon or tamarind rice showcase how beautifully versatile this humble grain can be. 
                Every region gives rice a new identity, turning simplicity into art.              
                </p>

                <p>
                Street Food with a Southern Twist
                <br/>
                From steaming filter coffee and vada in the morning to spicy mirchi bajji and sundal by evening — 
                South Indian street food is vibrant and full of life. The flavors are light yet powerful, offering warmth in every bite.
                </p>

                <p>
                Sweetness that Soothes the Soul
                <br/>
                South Indian desserts are a blend of purity and pleasure. Payasam, Kesari bath, coconut barfi, 
                and unniyappam — each dish carries the comfort of home and the blessing of tradition. 
                Simple ingredients, yet divine taste.
                </p>

                <p>
                In final words - South Indian food is not just about what’s on the plate, it’s about warmth, balance, 
                and belonging. Each meal is a quiet celebration of love and simplicity.
                It teaches us that true flavor lies not in extravagance, but in the joy of sharing.
                </p>

            `
        },
        2: {
            title: "उत्तर भारतीय व्यंजनों के स्वाद",
            content: 
            `
                <p>
                उत्तर भारत का भोजन केवल पेट भरने का साधन नहीं, बल्कि संस्कृति, परंपरा और मेहमाननवाज़ी का उत्सव है। हर कौर में बसी है सदियों पुरानी कहानी — 
                मुग़लिया राजसी व्यंजनों से लेकर घर की सादी दाल-रोटी तक। पंजाब की खुशबू, 
                दिल्ली की चहल-पहल, लखनऊ की नवाबी शान और कश्मीर की ठंडी वादियों का जायका — सब कुछ एक साथ मिलकर बनाते हैं उत्तर भारत की रसोई।
                </p>

                <p>
                मसालों की शाही विरासत
                <br/>
                उत्तर भारतीय व्यंजन अपने गाढ़े ग्रेवी, मखमली टेक्सचर और सुगंधित मसालों के लिए प्रसिद्ध हैं।
                बटर चिकन, पनीर टिक्का, दाल मखनी, रोगन जोश — ये केवल व्यंजन नहीं, बल्कि इतिहास के स्वाद हैं।
                हर मसाले की अपनी कहानी है, जो हर निवाले में ज़ायके का नया रंग घोल देती है।                
                </p>

                <p>
                रोटियाँ जो जोड़ती हैं दिलों को
                <br/>
                जहाँ दक्षिण भारत में चावल प्रमुख है, वहीं उत्तर भारत की पहचान है उसकी रोटियाँ — रोटी, नान, परांठा, कुलचा।
                मक्खन लगी परांठे की परतें हों या तंदूरी नान की महक — हर रोटी एक अलग एहसास देती है।
                और जब इसके साथ गरमा-गरम करी हो, तो बस क्या कहने!
                </p>

                <p>
                सड़क किनारे का स्वाद — ज़िंदगी के रंगों में लिपटा
                <br/>
                दिल्ली की गलियाँ या अमृतसर का बाज़ार, हर कोने में खुशबू बिखरी है — छोले भटूरे, गोलगप्पे, आलू टिक्की, काठी रोल।
                उत्तर भारत का स्ट्रीट फूड उतना ही जोशीला है जितने वहाँ के लोग — रंगीन, मज़ेदार और यादगार।
                </p>

                <p>
                मीठा जो हर दिल को पिघला दे
                <br/>
                उत्तर भारत की मिठाइयाँ हर भोजन का सुंदर समापन करती हैं।
                गुलाब जामुन की गर्माहट, जलेबी की करारी मिठास, रबड़ी की मलाईदार परतें और खीर की ठंडक — हर डेज़र्ट में छुपा है अपनापन और संतोष।
                </p>

                <p>
                अंतिम शब्दों में - उत्तर भारत का खाना सिर्फ़ ज़ायका नहीं, यह अपनापन, परंपरा और मेहमाननवाज़ी का प्रतीक है। हर व्यंजन एक कहानी कहता है — मसालों 
                की खुशबू, तंदूर की गर्माहट, और माँ के हाथों का स्पर्श। यह खाना हमें हमारी जड़ों से जोड़ता है, रिश्तों को मज़बूत करता है, और हर 
                निवाले में जीवन का उत्सव मनाता है।
                </p>

            `
        },
        3: {
            title: "মাছ, মিষ্টি এবং আরও অনেক কিছু - বাঙালি রানার আসল স্বাদ",
            content: 
            `
                <p>
                বাংলার রান্না মানেই এক বিস্ময়কর স্বাদের ভুবন। এই খাবার শুধু পেট ভরায় না, মনের ভিতর ছড়িয়ে দেয়  উষ্ণতা আর ভালোবাসা। 
                প্রতিটি পদে লুকিয়ে থাকে ঐতিহ্য, প্রকৃতি আর আবেগের এক অনবদ্য সংমিশ্রণ।
                </p>

                <p>
                মাছ — বাংলার প্রাণের অংশ
                <br/>
                বাঙালির জীবনে মাছের গুরুত্ব ভাষায় বোঝানো কঠিন। নদীমাতৃক এই ভূখণ্ডে মাছ শুধু প্রোটিন নয়, এটি সংস্কৃতির প্রতীক।
                ইলিশ ভাপার সর্ষের ঘ্রাণ, চিংড়ি মালাইকারির ক্রিমি স্বাদ, কিংবা কাতলা কষার ঝাঁজ — প্রতিটি পদে একেকটা গল্প।
                গ্রামের ঘরে যেমন মাটির চুলোর ধোঁয়ায় ভাপ ওঠে, তেমনি শহরের ফ্ল্যাটেও সেই ঘ্রাণেই তৈরি হয় সুখের মুহূর্ত।
                </p>

                <p>
                ভাত আর ভাতের সাথী
                <br/>
                বাঙালি মানেই ভাত, ভাতের সঙ্গে ডাল, ভাজা, চচ্চড়ি, শুক্তো বা আলু পোস্ত — প্রতিটি পদ সহজ অথচ হৃদয় ছুঁয়ে যায়।
                এই সাধারণ খাবারের মধ্যেই আছে এক শান্ত, গৃহস্থালি আনন্দ, যা প্রতিদিনের ক্লান্তি মুছে দেয়।
                </p>

                <p>
                মিষ্টি — আনন্দের অপর নাম
                <br/>
                বাংলার মিষ্টি মানেই সুখের প্রতীক। রসগোল্লা, সন্দেশ, চমচম, মিষ্টি দই — প্রতিটি মিষ্টির পেছনে লুকিয়ে থাকে কারিগরের স্নেহ আর প্রজন্মের ঐতিহ্য।
                একটু ঠান্ডা মিষ্টি দই, দুপুরের শেষে একবাটি পায়েস — এ যেন বাঙালির জীবনের মিষ্টি ছোঁয়া।
                </p>

                <p>
                আরও অনেক কিছু — বাঙালিয়ানার অজস্র রূপ
                <br/>
                শুধু মাছ-মাংস নয়, বাংলার রান্নায় আছে নিরামিষের অজস্র রূপ। বাঁধাকপি ঘেঁটে চিংড়ি, লাউ চিংড়ি, এনচোরের তরকারি 
                বা ছানার প্যাটিস— প্রতিটি পদই একেকটা অভিনব অভিজ্ঞতা। আর সঙ্গে থাকে এক কাপ ধোঁয়া ওঠা চা আর বিকেলের গল্প।
                </p>

                <p>
                শেষ কথা - বাঙালির রান্না কেবল রন্ধন নয় — এটি এক ঐতিহ্যের, ভালোবাসার, আর পারিবারিক বন্ধনের প্রতীক। প্রতিটি পদ যেন এক কবিতা, 
                যা মিষ্টি স্বাদে আর ঘ্রাণে গেয়ে যায় বাঙালিয়ানার গান।
                </p>
            `
        }
    };

    // Add click listeners to all blog links
    document.querySelectorAll('.blog-item .blog-content a').forEach((link, index) => {
    link.addEventListener('click', e => {
        e.preventDefault();

        const blog = blogs[index + 1]; // Match blog 1, 2, 3 in order
        if (!blog) return;

        document.getElementById('popupTitle').innerText = blog.title;
        document.getElementById('popupText').innerHTML = blog.content;
        document.getElementById('blogPopup').style.display = 'flex';
        document.body.style.overflow = 'hidden'; // disable scrolling
    });
    });

    // Close popup
    document.querySelector('.blog-popup-close').addEventListener('click', () => {
    document.getElementById('blogPopup').style.display = 'none';
    document.body.style.overflow = ''; // enable scrolling
    });

    // Close when clicking outside popup
    window.addEventListener('click', e => {
    if (e.target.id === 'blogPopup') {
        document.getElementById('blogPopup').style.display = 'none';
        document.body.style.overflow = '';
    }
    });
    });

})(jQuery);
