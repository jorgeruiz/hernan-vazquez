"use client"

import { useState, type ReactNode } from "react"
import Link from "next/link"

interface FAQItem {
  question: string
  answer: ReactNode
}

const faqs: FAQItem[] = [
  {
    question: "¿Cuándo debo consultar a un reumatólogo?",
    answer:
      "Debe consultar a un reumatólogo si presenta dolor articular persistente, rigidez en las articulaciones al despertar, inflamación o enrojecimiento en alguna articulación, fatiga inexplicable, o lesiones en la piel acompañadas de caída de cabello. Estos síntomas pueden indicar una enfermedad inflamatoria o autoinmune que requiere diagnóstico especializado. La automedicación solo enmascara los síntomas sin tratar la causa del problema.",
  },
  {
    question: "¿Qué enfermedades trata un reumatólogo?",
    answer: (
      <>
        Un reumatólogo trata enfermedades que afectan articulaciones, huesos, tendones, ligamentos y
        músculos, incluyendo{" "}
        <Link href="/enfermedades/artritis-reumatoide" className="text-primary hover:underline">
          artritis reumatoide
        </Link>
        ,{" "}
        <Link href="/enfermedades/lupus" className="text-primary hover:underline">
          lupus eritematoso sistémico
        </Link>
        , osteoporosis, fibromialgia, espondilitis anquilosante, artritis psoriásica, síndrome de
        Sjögren, vasculitis y artrosis. También maneja condiciones como hernias de disco,
        gonartrosis, coxartrosis y dolor de hombro de origen articular.
      </>
    ),
  },
  {
    question: "¿Dónde tiene consultorio el Dr. Hernán Vázquez González en Monterrey?",
    answer:
      "El Dr. Hernán Vázquez González atiende en dos consultorios: Hospital Christus Muguerza Sur (Carr. Nacional 6501, La Estanzuela, Piso 6, Consultorio 616, C.P. 64988), donde es el único reumatólogo en la zona sur de Monterrey, y CARE Medical Hub (Bolivia 103, Balcones de Galerías, Piso 12, Consultorio 14, C.P. 64620). Para citas: Tel. 81 8317 8342 / WhatsApp: 81 2565 6698.",
  },
  {
    question: "¿Qué diferencia hay entre artritis y artrosis?",
    answer:
      "La artritis es una inflamación activa de la articulación —puede ser autoinmune, infecciosa o metabólica— mientras que la artrosis es un desgaste progresivo del cartílago articular, sin inflamación sostenida. Ambas producen dolor articular, pero tienen causas, tratamientos y pronósticos distintos; el diagnóstico diferencial requiere evaluación por un reumatólogo.",
  },
  {
    question: "¿Qué credenciales tiene el Dr. Hernán Vázquez?",
    answer:
      "El Dr. Vázquez es médico cirujano partero egresado de la UANL, con especialidad en medicina interna y reumatología por la UNAM, y está certificado por el Colegio Mexicano de Reumatología. Actualmente se desempeña como tesorero de la mesa directiva del Colegio Mexicano de Reumatología y es el único reumatólogo en el Centro Médico Muguerza Hospital Sur.",
  },
  {
    question: "¿El dolor en las articulaciones por la mañana es signo de artritis?",
    answer: (
      <>
        La rigidez y el dolor articular al despertar —especialmente si dura más de 30 minutos— es uno
        de los síntomas más característicos de la{" "}
        <Link href="/enfermedades/artritis-reumatoide" className="text-primary hover:underline">
          artritis reumatoide
        </Link>{" "}
        y otras enfermedades inflamatorias. Si este síntoma es recurrente, se recomienda consultar
        con un reumatólogo para descartar una enfermedad autoinmune activa.
      </>
    ),
  },
  {
    question: "¿Cómo es el proceso de atención con el Dr. Hernán Vázquez?",
    answer:
      "El Dr. Vázquez ofrece atención personalizada con acompañamiento antes de la consulta, durante la consulta —con tiempo suficiente para explicar el diagnóstico y resolver dudas— y seguimiento post-consulta para monitorear la evolución de la enfermedad. Este modelo de atención continua lo distingue del esquema estándar de consulta de 15 minutos.",
  },
]

export default function FAQAccordion() {
  const [openItems, setOpenItems] = useState<number[]>([])

  const toggle = (index: number) => {
    setOpenItems((prev) =>
      prev.includes(index) ? prev.filter((i) => i !== index) : [...prev, index]
    )
  }

  return (
    <div className="divide-y divide-gray-100">
      {faqs.map((faq, index) => {
        const isOpen = openItems.includes(index)
        const panelId = `faq-panel-${index}`
        const btnId = `faq-btn-${index}`

        return (
          <div key={index} className="py-1">
            <button
              id={btnId}
              type="button"
              onClick={() => toggle(index)}
              aria-expanded={isOpen}
              aria-controls={panelId}
              className="w-full flex items-center justify-between gap-4 py-5 text-left group"
            >
              <span className="text-base font-semibold text-midnight group-hover:text-primary transition-colors leading-snug pr-4">
                {faq.question}
              </span>
              <span
                className={`faq-icon flex-shrink-0 w-6 h-6 rounded-full border flex items-center justify-center ${
                  isOpen
                    ? "open bg-primary border-primary text-white"
                    : "border-gray-200 text-gray-400 group-hover:border-primary group-hover:text-primary"
                }`}
                aria-hidden="true"
              >
                <svg width="10" height="10" viewBox="0 0 10 10" fill="currentColor">
                  <path d="M5 0v10M0 5h10" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round"/>
                </svg>
              </span>
            </button>

            <div
              id={panelId}
              role="region"
              aria-labelledby={btnId}
              aria-hidden={!isOpen}
              className={`faq-content ${isOpen ? "open" : ""}`}
            >
              <div className="faq-inner">
                <div className="pb-5 text-muted leading-relaxed text-sm md:text-base pr-8">
                  {faq.answer}
                </div>
              </div>
            </div>
          </div>
        )
      })}
    </div>
  )
}
