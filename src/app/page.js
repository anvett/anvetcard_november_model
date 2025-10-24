"use client";

import React from "react";
import ProfileCard from "@/components/profile/ProfileCard/ProfileCard";
import ContactMethods from "@/components/profile/ContactMethods/ContactMethods";
import SocialMediaLinks from "@/components/profile/SocialMediaLinks/SocialMediaLinks";
import GalleryWithModal from "@/components/cardContent/GalleryWithModal/GalleryWithModal";
import Slider from "@/components/cardContent/Slider/Slider";
import EducationExperience from "@/components/cardContent/EducationExperience/EducationExperience";
import BankInfo from "@/components/cardContent/PaymentInfo/PaymentInfo";
import CallToAction from "@/components/cardContent/cta/cta";
import Testimonials from "@/components/cardContent/Testimonials/Testimonials";
import QRDisplay from "@/components/cardContent/QRDisplay/QRDisplay";

import { servicesItems } from "@/data/products";
import { educationEntries } from "@/data/education";
import { slidesData } from "@/data/slides";
import { banksData } from "@/data/banks";
import { contactsData } from "@/data/contact";
import { socialLinks } from "@/data/socialLinks";
import { profileData } from "@/data/profile";
import { galleryItems } from "@/data/gallery";
import { testimonialsData } from "@/data/testimonial";

export default function TemplateCard() {
  return (
    <main className="min-h-screen flex flex-col bg-gradient-light">
      {/* =========================
         🧍 Perfil principal
      ========================== */}
      <section id="inicio" className="w-full bg-gradient-primary text-light">
        <ProfileCard
          profile={profileData}
          layoutOptions={{
            bgColor: "bg-transparent",
            textColor: "text-light",
            borderColor: "border-secondary",
            nameSize: "text-size-7 sm:text-size-9",
            titleSize: "text-size-3 sm:text-size-4",
            descriptionSize: "text-size-2 sm:text-size-3",
          }}
          imageOptions={{
            width: 300,
            height: 300,
            size: "w-[300px] h-[220px] sm:w-[400px] sm:h-[280px]",
            rounded: "rounded-xl",
            shadow: "shadow-lg shadow-secondary",
          }}
          animationOptions={{
            duration: 0.8,
          }}
          buttonOptions={{
            type: "btn-rounded",
            bgColor: "bg-primary shadow-md shadow-dark",
            textColor: "text-light",
            textSize: "text-size-2 sm:text-size-3",
            saveLabel: "Guardar Contacto",
            whatsappLabel1: "Atención",
            whatsappLabel2: "Soporte",
            vcfLink: "/assets/vcards/torque.vcf",
            whatsappMessage1:
              "Hola Torque Taller, quisiera información sobre mantenimiento de mi vehículo.",
            whatsappMessage2:
              "Hola Torque Taller, necesito asistencia técnica.",
            shareLabel: "Compartir Tarjeta",
            shareMessage:
              "Te comparto la tarjeta digital de Torque Taller ⚙️ Solución Automotriz 🚗 Cumbayá, Ecuador",
            shareUrl: "https://torque.anvetcard.com",
          }}
          useSliderAsProfile={false}
          profileSliderItems={[]}
        />

        <ContactMethods
          contacts={contactsData}
          variant="with-text"
          layoutOptions={{
            bgColor: "bg-transparent",
            gap: "gap-4",
            padding: "pt-spacing-4 pb-spacing-2",
          }}
          buttonOptions={{
            buttonType: "btn-rounded",
            bgColor: "bg-primary shadow-md shadow-dark",
            textColor: "text-light",
            textSize: "text-size-2",
            iconSize: "w-9 h-9 sm:w-12 sm:h-12",
          }}
          modalOptions={{
            modalBgColor: "bg-light",
            modalTextColor: "text-dark",
            modalTextSize: "text-base",
            modalTitle: "Ubicación y Horarios",
            modalButtonText: "Cerrar",
            animationDuration: 0.5,
          }}
        />

        <SocialMediaLinks
          socialLinks={socialLinks}
          variant="icon-only"
          layoutOptions={{
            layout: "row",
            gap: "gap-2",
            componentBgColor: "bg-transparent",
            padding: "p-4 pb-spacing-3",
          }}
          buttonOptions={{
            buttonType: "btn-rounded",
            bgColor: "bg-primary shadow-md shadow-dark",
            hoverColor: "hover:bg-primary hover:text-light",
            iconSize: "w-9 h-9 sm:w-12 sm:h-12",
          }}
          animate={true}
        />
      </section>

      {/* =========================
         🎓 Experiencia / Beneficios
      ========================== */}
      <section className="bg-gradient-contrast">
        <EducationExperience
          entries={educationEntries}
          componentTitle="¿Por qué elegir Torque Taller?"
          titleOptions={{
            text: "Calidad, experiencia y confianza",
            color: "text-primary",
            size: "text-size-5 sm:text-size-7",
          }}
          blockOptions={{
            gap: "gap-6",
            bgColor: "bg-transparent",
          }}
          accordionOptions={{
            bgColor: "bg-light",
            borderColor: "border border-gray-300",
            contentBgColor: "bg-gradient-secondary",
          }}
          textOptions={{
            titleColor: "text-primary",
            titleSize: "text-size-2 sm:text-3",
            detailColor: "text-light",
            detailSize: "text-size-1 sm:text-2",
          }}
          behaviorOptions={{
            useBulletPoints: true,
            animate: true,
          }}
        />
      </section>

      {/* =========================
         🧰 Servicios
      ========================== */}
      <section id="services" className="bg-gradient-subtle">
        <GalleryWithModal
          items={servicesItems}
          whatsappNumber="593939950529"
          titleOptions={{
            text: "Nuestros Servicios",
            color: "text-secondary",
            size: "text-size-5 sm:text-size-7",
            subtitle:
              "Mecánica automotriz integral: mantenimiento, reparación y diagnóstico con tecnología avanzada.",
            subtitleColor: "text-light",
            subtitleSize: "text-size-2 sm:text-size-3",
            description: "Haz clic en cada imagen para más información.",
            descriptionColor: "text-light",
            descriptionSize: "text-size-1 sm:text-size-2",
          }}
          galleryOptions={{
            bgColor: "bg-transparent",
            itemBg: "bg-light shadow-lg shadow-dark",
            titleColor: "text-light",
            titleSize: "text-size-2 sm:text-3",
          }}
          modalOptions={{
            bgColor: "bg-gradient-vivid",
            titleColor: "text-secondary",
            titleSize: "text-size-4 sm:text-size-5",
            descriptionColor: "text-light",
            descriptionSize: "text-base sm:text-lg",
            highlightColor: "text-secondary",
            highlightSize: "text-size-4 sm:text-size-5",
            aspectRatio: "4/3",
          }}
          buttonOptions={{
            text: "Consultar por WhatsApp",
            type: "btn-rounded",
            size: "text-base sm:text-lg",
            bgColor: "bg-light",
            textColor: "text-primary",
            hoverColor: "hover:bg-secondary hover:text-dark",
          }}
        />
      </section>

      {/* =========================
         🎞️ Slider
      ========================== */}
      <section id="galeria" className="bg-light">
        <Slider
          slides={slidesData}
          titleOptions={{
            text: "Tecnología y experiencia al servicio de tu vehículo",
            color: "text-primary",
            size: "text-size-5 sm:text-size-7",
            weight: "font-semibold",
          }}
          carouselOptions={{
            bgColor: "bg-transparent",
            borderColor: "border border-light",
            borderRadius: "rounded-xl",
            shadow: "shadow-xl",
            imageSize: "w-3/4 sm:w-1/2",
            gap: "gap-6",
          }}
          buttonOptions={{
            bgColor: "bg-primary",
            textColor: "text-light",
            hoverColor: "hover:bg-secondary hover:text-dark",
            activeBgColor: "bg-secondary",
            activeTextColor: "text-primary",
          }}
          behaviorOptions={{
            animationSpeed: 1.0,
            loop: true,
            autoplay: true,
            autoplaySpeed: 4000,
            showIndicators: false,
          }}
        />
      </section>

      {/* =========================
         💬 Testimonios
      ========================== */}
      <section className="bg-gradient-primary">
        <Testimonials
          testimonials={testimonialsData}
          titleOptions={{
            text: "Lo que opinan nuestros clientes",
            color: "text-primary",
            size: "text-size-5 sm:text-size-7",
            alignment: "text-center",
          }}
          carouselOptions={{
            autoplay: true,
            loop: true,
            animationSpeed: 0.8,
          }}
          cardOptions={{
            bgColor: "bg-light",
            textColor: "text-primary",
            borderRadius: "rounded-xl",
            shadow: "shadow-xl shadow-dark",
          }}
          textOptions={{
            nameColor: "text-dark",
            nameSize: "text-size-3",
            titleColor: "text-primary font-semibold",
            titleSize: "text-size-1",
            messageColor: "text-dark",
            messageSize: "text-size-1 sm:text-size-2",
          }}
        />
      </section>

      {/* =========================
         💳 Información de pago
      ========================== */}
      {/* <section id="info_pago" className="bg-gradient-subtle">
        <BankInfo
          banks={banksData}
          titleOptions={{
            text: "Formas de Pago",
            color: "text-dark",
            size: "text-size-4 sm:text-size-5",
          }}
          layoutOptions={{
            bgColor: "bg-transparent",
            layout: "row",
            iconSize: 100,
            borderColor: "border border-accent",
          }}
          modalOptions={{
            bgColor: "bg-gradient-primary",
            titleColor: "text-secondary",
            textColor: "text-light",
            buttonType: "btn-rounded",
            buttonBgColor: "bg-secondary",
            buttonTextColor: "text-dark",
            copyButtonText: "Copiar",
            closeButtonText: "Cerrar",
          }}
        />
      </section> */}

      {/* =========================
         🔳 Código QR
      ========================== */}
      <QRDisplay
        titleOptions={{
          text: "Escanea y contáctanos",
          color: "text-secondary",
          size: "text-size-4 sm:text-size-5",
          weight: "font-semibold",
        }}
        qrOptions={{
          image: "/assets/images/qrcode.png",
          size: "w-52 h-52",
          alt: "Código QR Torque Taller",
          borderColor: "border border-secondary",
          borderRadius: "rounded-sm",
          shadow: "shadow-lg shadow-secondary",
          bgColor: "bg-gradient-secondary",
          gap: "gap-6",
        }}
      />

      {/* =========================
         📞 Llamado a la acción
      ========================== */}
      <section className="bg-gradient-dark">
        <CallToAction
          titleOptions={{
            text: "¡Agenda tu servicio ahora!",
            color: "text-secondary",
            size: "text-3xl sm:text-4xl",
            weight: "font-extrabold",
          }}
          buttonOptions={{
            text: "Hablar con un asesor",
            phoneNumber: "+593939950529",
            type: "btn-rounded",
            bgColor: "bg-primary",
            textColor: "text-light",
            hoverColor: "hover:bg-primary hover:text-light",
            borderColor: "border border-transparent",
            textSize: "text-lg sm:text-xl",
          }}
          layoutOptions={{
            bgColor: "bg-transparent",
            borderColor: "border-none",
            borderRadius: "rounded-xl",
            shadow: "shadow-xl",
            backgroundImage: "/assets/images/cta-back.jpg",
          }}
        />
      </section>
    </main>
  );
}
