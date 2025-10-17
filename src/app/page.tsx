"use client";

import NavbarStyleApple from '@/components/navbar/NavbarStyleApple/NavbarStyleApple';
import HeroSplit from '@/components/sections/hero/HeroSplit';
import SplitAbout from '@/components/sections/about/SplitAbout';
import FeatureCardTwo from '@/components/sections/feature/FeatureCardTwo';
import TestimonialCardTwo from '@/components/sections/testimonial/TestimonialCardTwo';
import ContactCenter from '@/components/sections/contact/ContactCenter';
import FooterBase from '@/components/sections/footer/FooterBase';
import { ThemeProvider } from "@/providers/ThemeProvider";
import { Leaf, Yoga } from "lucide-react";

const assetMap = [
  {"id":"hero-image","url":"https://images.pexels.com/photos/7031706/pexels-photo-7031706.jpeg?auto=compress&cs=tinysrgb&h=650&w=940","alt":"Interior of modern spacious fitness club with various sports machines and equipment placed on parquet floor near panoramic windows"},
  {"id":"about-image","url":"https://images.pexels.com/photos/1954524/pexels-photo-1954524.jpeg?auto=compress&cs=tinysrgb&h=650&w=940","alt":"Young man workouts on treadmill in modern gym with large windows and natural light."},
  {"id":"team-member","url":"https://images.pexels.com/photos/416754/pexels-photo-416754.jpeg?auto=compress&cs=tinysrgb&h=650&w=940","alt":"Female athlete performing dumbbell exercises with trainer's guidance in a gym setting."},
  {"id":"testimonial-image","url":"https://images.pexels.com/photos/6972784/pexels-photo-6972784.jpeg?auto=compress&cs=tinysrgb&h=650&w=940","alt":"A heartwarming moment between grandfather and grandson laughing and playing on a cozy sofa indoors."},
  {"id":"gym-logo","url":"https://images.pexels.com/photos/7991876/pexels-photo-7991876.jpeg?auto=compress&cs=tinysrgb&h=650&w=940","alt":"A woman boxer stretches on ropes in a gym, preparing for a training session."}
];

export default function HomePage() {
  return (
    <ThemeProvider
      defaultButtonVariant="icon-arrow"
      defaultTextAnimation="background-highlight"
      borderRadius="pill"
    >
      <div id="nav" data-section="nav">
        <div className="mx-auto px-4 md:px-6">
          <NavbarStyleApple
            navItems={[
              {"name":"Home","id":"home"},
              {"name":"About Us","id":"about"},
              {"name":"Services","id":"services"},
              {"name":"Contact","id":"contact"}
            ]}
            logoSrc="https://images.pexels.com/photos/7991876/pexels-photo-7991876.jpeg?auto=compress&cs=tinysrgb&h=650&w=940"
            brandName="Gold Gym"
          />
        </div>
      </div>
      <div id="hero" data-section="hero" className="scroll-mt-24">
        <div className="mx-auto px-4 md:px-6">
          <HeroSplit
            title="Transform Your Fitness"
            description="Join Gold Gym and unlock your full potential with top-notch equipment and expert guidance."
            imageSrc="https://images.pexels.com/photos/7031706/pexels-photo-7031706.jpeg?auto=compress&cs=tinysrgb&h=650&w=940"
            imageAlt="Interior of modern spacious fitness club with various sports machines and equipment placed on parquet floor near panoramic windows"
            buttons={[
              {"text":"Join Now","href":"contact"},
              {"text":"Learn More","href":"about"}
            ]}
          />
        </div>
      </div>
      <div id="about" data-section="about" className="scroll-mt-24">
        <div className="mx-auto px-4 md:px-6">
          <SplitAbout
            title="About Gold Gym"
            description="Discover our legacy of strength and dedication to your fitness aspirations."
            bulletPoints={[
              {"title":"State-of-the-Art Equipment","description":"Our gym is equipped with the latest machinery to cater to all your fitness needs."},
              {"title":"World-Class Trainers","description":"Benefit from the expertise of our certified trainers."}
            ]}
            imageSrc="https://images.pexels.com/photos/1954524/pexels-photo-1954524.jpeg?auto=compress&cs=tinysrgb&h=650&w=940"
            imageAlt="Young man workouts on treadmill in modern gym with large windows and natural light."
          />
        </div>
      </div>
      <div id="feature" data-section="feature" className="scroll-mt-24">
        <div className="mx-auto px-4 md:px-6">
          <FeatureCardTwo
            title="Our Features"
            description="Explore the facilities and services that make us unique."
            features={[
              {"title":"Wide Range of Classes","description":"From yoga to HIIT, we offer classes to suit your style.","icon":Yoga},
              {"title":"Nutritional Support","description":"Get personalized diet plans from our nutrition experts.","icon":Leaf}
            ]}
          />
        </div>
      </div>
      <div id="testimonial" data-section="testimonial" className="scroll-mt-24">
        <div className="mx-auto px-4 md:px-6">
          <TestimonialCardTwo
            testimonials={[
              {"id":"1","name":"Chris P.","role":"Member","testimonial":"Gold Gym transformed my life with its exceptional facilities and supportive community.","imageSrc":"https://images.pexels.com/photos/6972784/pexels-photo-6972784.jpeg?auto=compress&cs=tinysrgb&h=650&w=940","imageAlt":"A heartwarming moment between grandfather and grandson laughing and playing on a cozy sofa indoors."}
            ]}
            title="What Our Members Say"
            description="Hear from those who have experienced the transformation at Gold Gym."
          />
        </div>
      </div>
      <div id="contact" data-section="contact" className="scroll-mt-24">
        <div className="mx-auto px-4 md:px-6">
          <ContactCenter
            tag="Get in Touch"
            title="Join Gold Gym Today"
            description="Contact us to start your fitness journey and achieve your goals."
            onSubmit="(email) => console.log(email)"
          />
        </div>
      </div>
      <div id="footer" data-section="footer" className="scroll-mt-24">
        <div className="mx-auto px-4 md:px-6">
          <FooterBase
            columns={[
              {"title":"Explore","items":[{"label":"About Us","href":"about"},{"label":"Contact","href":"contact"}]},
              {"title":"Legal","items":[{"label":"Terms","href":"terms"},{"label":"Privacy","href":"privacy"}]}
            ]}
            logoSrc="https://images.pexels.com/photos/7991876/pexels-photo-7991876.jpeg?auto=compress&cs=tinysrgb&h=650&w=940"
            copyrightText="© 2025 Gold Gym"
          />
        </div>
      </div>
    </ThemeProvider>
  );
}