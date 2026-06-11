import { useState } from "react";

export default function FAQSection() {
const [open, setOpen] = useState<number | null>(0);
  const faqs = [
    {
      question: "How does it works?",
      answer:
        "Imperdiet ut tristique viverra nunc. Ultrices orci vel auctor cursus turpis nibh placerat massa. Fermentum urna ut at et in. Turpis aliquet cras hendrerit enim condimentum. Condimentum interdum risus bibendum urna. Augue aliquet varius faucibus ut integer tristique ut. Pellentesque id nibh sed nulla non nulla",
    },
    {
      question: "Can I rent a car without a credit card?",
      answer: "Yes, some providers allow debit cards depending on policy.",
    },
    {
      question: "What are the requirements for renting a car?",
      answer: "Valid license, ID proof, and minimum age requirement.",
    },
    {
      question:
        "Does Car Rental allow me to tow with or attach a hitch to the rental vehicle?",
      answer: "Usually not allowed. Check rental terms.",
    },
    {
      question:
        "Does Car Rental offer coverage products for purchase with my rental?",
      answer: "Yes, insurance options are available.",
    },
  ];

  return (
    <section className="
     px-4 md:px-10 py-12">
      <div className="max-w-7xl mx-auto space-y-10">

        {/* Heading */}
        <h2 className="text-center text-xl md:text-5xl font-bold">
          Top Car Rental Questions
        </h2>

        {/* Accordion */}
        <div className="space-y-4">
          {faqs.map((item, index) => (
            <div
              key={index}
              className="bg-white rounded-lg border p-4 cursor-pointer"
              onClick={() => setOpen(open === index ? null : index)}
            >
              <div className="flex justify-between items-center">
                <h3 className="text-sm md:text-base font-bold">
                  {item.question}
                </h3>
                <span>{open === index ? "−" : "+"}</span>
              </div>

              {open === index && (
                <p className="text-md text-gray-500 mt-3">
                  {item.answer}
                </p>
              )}
            </div>
          ))}
        </div>

        {/* CTA Section */}
        <div className="rounded-2xl p-6 flex py-20 flex-col md:flex-row items-center justify-between gap-6"
           style={{
        backgroundImage: 'url("/Frame_17.png")',
        backgroundSize: "cover",
        backgroundPosition: "center",
      }}
        
        >

          {/* Left */}
          <div className="text-white md:pl-12">
            <h3 className="text-lg md:text-4xl font-bold">
              Looking for a car?
            </h3>
            <p className="text-lg md:text-2xl font-semibold mt-2">
              +537 547-6401
            </p>
            <p className="text-sm opacity-80 mt-2">
              Amet cras hac orci lacus. Faucibus ipsum arcu lectus nibh sapien.
            </p>

            <button className="mt-4 bg-orange-400 text-white px-4 py-2 rounded-lg text-sm">
              Book now
            </button>
          </div>

        </div>

      </div>
    </section>
  );
}