import HeroArchPoster from "@/components/sections/hero/HeroArchPoster";
import StatementPlusConcept from "@/components/sections/statement/StatementPlusConcept";
import ServicesNightList from "@/components/sections/features/ServicesNightList";
import PricingFramedSlider from "@/components/sections/pricing/PricingFramedSlider";
import GalleryWindowMerge from "@/components/sections/gallery/GalleryWindowMerge";
import TestimonialPhotoQuote from "@/components/sections/testimonial/TestimonialPhotoQuote";
import ContactPlumForm from "@/components/sections/contact/ContactPlumForm";

export default function HomePage() {
  return (
    <>
      <div id="hero" data-webild-section="HeroArchPoster" data-webild-section-id="HeroArchPoster-1" data-section="hero" className="contents" data-scene>
        <HeroArchPoster
          title="Daung TE"
          script="Kampot"
          labelLeft="Lakeside Resort"
          labelRight="Snam Brampi"
          marquee={[
            "Water Sports",
            "River Huts",
            "Fresh Coconuts",
            "Lake Beach"
          ]}
          imageSrc="https://img.b2bpic.net/free-photo/friends-taking-walk-beach_23-2148651364.jpg"
          imageAlt="lush river landscape"
          cta={{
            text: "Book a Hut",
            href: "#pricing"
          }}
        />
      </div>

      <div id="statement" data-webild-section="StatementPlusConcept" data-webild-section-id="StatementPlusConcept-1" data-section="statement">
        <StatementPlusConcept
          label="Lakeside Haven"
          title="Experience a peaceful family retreat with fresh river breeze and shaded wooden huts in Snam Brampi."
          description="Gather with loved ones by the Kampot waterside, enjoy local snacks, or bring your own food for a memorable day outdoors."
        />
      </div>

      <div id="services" data-webild-section="ServicesNightList" data-webild-section-id="ServicesNightList-1" data-section="services" data-scene>
        <ServicesNightList
          items={[
            {
              title: "Kayaking",
              description: "Paddle along quiet river waters with stable single or double kayaks.",
              imageSrc: "https://img.b2bpic.net/free-photo/woman-holding-paddle-kayak-river_1153-4360.jpg",
              imageAlt: "woman paddling in kayak"
            },
            {
              title: "Motorboat tours",
              description: "Scenic river cruises guided along the Kampot landscape for $15 per ride.",
              imageSrc: "https://img.b2bpic.net/free-photo/dating-couple_1098-19763.jpg",
              imageAlt: "couple in swan boat"
            },
            {
              title: "Water slides",
              description: "Splashing lake fun and waterslides for kids and families visiting Kampot.",
              imageSrc: "https://img.b2bpic.net/free-photo/family-four-enjoying-day-swimming-pool-together_23-2149025456.jpg",
              imageAlt: "family swimming in pool"
            },
            {
              title: "Jet ski rides",
              description: "High-speed water fun on the river available for $25 per ride.",
              imageSrc: "https://img.b2bpic.net/free-photo/man-kayak-rowing-concept_23-2148593452.jpg",
              imageAlt: "man paddling in blue kayak"
            },
            {
              title: "Beach lounging",
              description: "Relax under palm trees on our peaceful sandy lakeside banks.",
              imageSrc: "https://img.b2bpic.net/free-photo/children-having-fun-by-sea_23-2149214065.jpg",
              imageAlt: "family playing on the beach"
            },
            {
              title: "Photo spots",
              description: "Capture pictures with Kampot mountain and river backdrops.",
              imageSrc: "https://img.b2bpic.net/free-photo/river-with-rapids-fog-forest-morning-dawn_169016-14234.jpg",
              imageAlt: "friends sitting together outdoors"
            }
          ]}
          imageSrc="https://img.b2bpic.net/free-photo/mesmerizing-view-calm-ocean-blue-sky-perfect-background_181624-32657.jpg"
          imageAlt="Mesmerizing view of the calm ocean under the blue sky - perfect for background"
          cta={{
            text: "Reserve a hut",
            href: "#pricing"
          }}
        />
      </div>

      <div id="pricing" data-webild-section="PricingFramedSlider" data-webild-section-id="PricingFramedSlider-1" data-section="pricing">
        <PricingFramedSlider
          title="Day Huts & Stays"
          script="huts"
          items={[
            {
              name: "Small Hut",
              price: "$10",
              period: "per day",
              description: "Cozy shaded bamboo spot for small families relaxing by the water.",
              specs: [
                {
                  label: "Capacity",
                  value: "2 to 3 guests"
                },
                {
                  label: "Access",
                  value: "River view"
                },
                {
                  label: "Features",
                  value: "Power outlets"
                }
              ],
              imageSrc: "https://img.b2bpic.net/free-photo/view-tank-container-water-storage_23-2151748311.jpg",
              imageAlt: "tropical beach hut",
              cta: {
                text: "Reserve small hut",
                href: "#contact-plum-form"
              }
            },
            {
              name: "Waterfront Hut",
              price: "$15",
              period: "per day",
              description: "Sit directly over the cooling water with comfortable lounge mats.",
              specs: [
                {
                  label: "Capacity",
                  value: "2 to 4 guests"
                },
                {
                  label: "Access",
                  value: "Overwater"
                },
                {
                  label: "Features",
                  value: "Lounge mats"
                }
              ],
              imageSrc: "https://img.b2bpic.net/free-photo/backpacker-chilling-hammock_23-2147665136.jpg",
              imageAlt: "Overwater bamboo hut resting over calm river water",
              cta: {
                text: "Reserve waterfront",
                href: "#contact-plum-form"
              }
            },
            {
              name: "Family Bungalow",
              price: "$25",
              period: "per day",
              description: "Spacious shelter for larger groups with private deck and cooling fans.",
              specs: [
                {
                  label: "Capacity",
                  value: "4 to 6 guests"
                },
                {
                  label: "Access",
                  value: "Lake view"
                },
                {
                  label: "Features",
                  value: "Cooling fans"
                }
              ],
              imageSrc: "https://img.b2bpic.net/free-photo/shot-lake-with-rocks-front-greenery_181624-154.jpg",
              imageAlt: "rocks by the water edge",
              cta: {
                text: "Reserve bungalow",
                href: "#contact-plum-form"
              }
            }
          ]}
        />
      </div>

      <div id="gallery" data-webild-section="GalleryWindowMerge" data-webild-section-id="GalleryWindowMerge-1" data-section="gallery" data-scene data-gallery>
        <GalleryWindowMerge
          word="KAMPOT"
          quote="We created a peaceful lakeside haven where families can relax together in Kampot."
          credit="Ryan Hayes, Resort Founder"
          imageSrc="https://img.b2bpic.net/free-photo/vertical-shot-beautiful-sunset-beach_181624-18213.jpg"
          imageAlt="Vertical shot of beautiful sunset at the beach"
          items={[
            {
              title: "Lakeside sunset",
              imageSrc: "https://img.b2bpic.net/free-photo/beautiful-tropical-nature_23-2151979546.jpg",
              imageAlt: "Beautiful tropical nature"
            },
            {
              title: "Mountain views",
              imageSrc: "https://img.b2bpic.net/free-photo/happy-young-company-smiling-friends-sitting-park-man-women-having-fun-together_285396-9035.jpg",
              imageAlt: "sunset view of resort structure"
            },
            {
              title: "Water slide zone",
              imageSrc: "https://img.b2bpic.net/free-photo/lagkawi-resort-nestled-amidst-tropical-hills_58702-24529.jpg",
              imageAlt: "resort view with hills"
            },
            {
              title: "Shaded river huts",
              imageSrc: "https://img.b2bpic.net/free-photo/lake-with-mountains-background_1136-138.jpg",
              imageAlt: "sunset over calm lake"
            },
            {
              title: "Family gatherings",
              imageSrc: "https://img.b2bpic.net/free-photo/group-beautiful-young-people-pier-friends-satisfaction-creates-emotional-life_146671-18970.jpg",
              imageAlt: "Group of beautiful young people on the pier, friends satisfaction creates emotional life."
            },
            {
              title: "Kayaking on river",
              imageSrc: "https://img.b2bpic.net/free-photo/group-people-kayaks-reeds-autumn-river_1153-3722.jpg",
              imageAlt: "Group of people in kayaks among reeds on the autumn river."
            }
          ]}
        />
      </div>

      <div id="testimonial" data-webild-section="TestimonialPhotoQuote" data-webild-section-id="TestimonialPhotoQuote-1" data-section="testimonial" data-scene>
        <TestimonialPhotoQuote
          items={[
            {
              quote: "The riverside huts are peaceful and perfect for family gatherings. Kids loved the water slides!",
              name: "Natalie Carter",
              role: "Parent"
            },
            {
              quote: "Great place to relax with friends. Fresh coconuts by the lake and easy boat rentals.",
              name: "Nathan Barnes",
              role: "Weekend traveler"
            },
            {
              quote: "Beautiful mountain views and friendly staff. We brought our own food and rented a hut.",
              name: "Holly Patel",
              role: "Local guest"
            }
          ]}
          imageSrc="https://img.b2bpic.net/free-photo/pier-sea-beautiful-sunset-zanzibar-east-africa_181624-11635.jpg"
          imageAlt="Pier on the sea during a beautiful sunset in Zanzibar, East Africa"
        />
      </div>

      <div id="contact-plum-form" data-webild-section="ContactPlumForm" data-webild-section-id="ContactPlumForm-1" data-section="contact-plum-form">
        <ContactPlumForm
          title="Reserve Your Hut"
          script="Resort"
          options={[
            "Small Hut ($10 / day)",
            "Family Hut ($25 / day)",
            "Day Pass ($15 / day)",
            "General Inquiry"
          ]}
          submitText="Send Booking"
          labels={{
            name: "Full Name",
            email: "Email or Phone",
            enquiry: "Booking Type",
            message: "Date & Group Details",
            sending: "Sending...",
            sent: "Inquiry Sent",
            error: "Failed. Please call us.",
            thanks: "Thank you! We will reply promptly."
          }}
        />
      </div>
    </>
  );
}
