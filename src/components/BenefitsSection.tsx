import React from 'react';
import { Benefit } from '../types';

interface BenefitsSectionProps {
  benefits: Benefit[];
}

export default function BenefitsSection({ benefits }: BenefitsSectionProps) {
  const getEmoji = (type: string) => {
    switch (type) {
      case 'skin':
        return '💧';
      case 'hair':
        return '👩‍🦱';
      case 'cooking':
        return '🔍';
      case 'wellness':
        return '🌿';
      default:
        return '🌿';
    }
  };

  return (
    <section id="benefits" className="py-20 bg-[#faf9f6] border-b border-gray-100">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <h2 className="text-3xl sm:text-4xl font-serif text-center font-bold text-neutral-900 mb-14 tracking-tight">
          Benefits of Coconut Oil
        </h2>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
          {benefits.map((benefit) => (
            <div
              key={benefit.id}
              className="bg-white rounded-2xl p-6 border border-gray-100 shadow-xs transition-all duration-300 hover:shadow-md hover:-translate-y-1 flex flex-col items-start"
            >
              <div className="space-y-4">
                {/* Clean Emoji Icon */}
                <span className="text-3xl block leading-none">
                  {getEmoji(benefit.iconType)}
                </span>

                {/* Card Title */}
                <h3 className="text-lg font-bold text-neutral-800 font-sans tracking-tight">
                  {benefit.title}
                </h3>

                {/* Bullet Points */}
                <ul className="space-y-2 text-sm text-neutral-600 font-sans font-light">
                  {benefit.points.map((point, index) => (
                    <li key={index} className="flex items-start gap-2 leading-relaxed">
                      <span className="text-neutral-500">•</span>
                      <span>{point}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
