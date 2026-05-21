import React, { useState } from 'react';
import { Testimonial } from '../types';
import { Check } from 'lucide-react';

interface ShareExperienceFormProps {
  onAddTestimonial: (testimonial: Testimonial) => void;
}

export default function ShareExperienceForm({ onAddTestimonial }: ShareExperienceFormProps) {
  const [name, setName] = useState('');
  const [rating, setRating] = useState(5);
  const [review, setReview] = useState('');
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!name.trim() || !review.trim()) return;

    // We can assign a beautiful random portrait avatar for the user
    const randomId = Math.floor(Math.random() * 100);
    const gender = Math.random() > 0.5 ? 'women' : 'men';
    const avatar = `https://randomuser.me/api/portraits/thumb/${gender}/${randomId}.jpg`;

    const newTestimonial: Testimonial = {
      id: `testimonial-user-${Date.now()}`,
      author: name,
      rating,
      content: review,
      avatar
    };

    onAddTestimonial(newTestimonial);
    setSubmitted(true);
    
    // Reset state
    setName('');
    setRating(5);
    setReview('');

    // Hide success alert after 4 seconds
    setTimeout(() => {
      setSubmitted(false);
    }, 4000);
  };

  return (
    <section className="py-16 bg-neutral-50/30 border-b border-gray-100">
      <div className="max-w-3xl mx-auto px-4 sm:px-6">
        <div className="bg-white rounded-3xl border border-gray-100 p-8 sm:p-10 shadow-xs">
          <h2 className="text-2xl sm:text-3xl font-serif font-bold text-neutral-900 mb-6 tracking-tight">
            Share Your Experience
          </h2>

          {submitted && (
            <div className="mb-6 p-4 bg-emerald-50 border border-emerald-100 rounded-2xl flex items-center gap-3 text-emerald-800 text-sm font-medium animate-in fade-in slide-in-from-top-3 duration-300">
              <div className="w-6 h-6 rounded-full bg-emerald-600 flex items-center justify-center text-white shrink-0">
                <Check className="w-4 h-4" />
              </div>
              <span>Thank you for sharing! Your review is posted live under testimonials.</span>
            </div>
          )}

          <form onSubmit={handleSubmit} className="space-y-6">
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
              {/* Name Field */}
              <div>
                <label htmlFor="name-input" className="block text-sm font-semibold text-neutral-800 mb-2">
                  Name
                </label>
                <input
                  id="name-input"
                  type="text"
                  required
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  placeholder="Your name"
                  className="w-full bg-neutral-50 border border-neutral-200 focus:border-emerald-700 focus:bg-white rounded-xl px-4 py-3 text-sm text-neutral-800 outline-none transition-all"
                />
              </div>

              {/* Rating Field */}
              <div>
                <label htmlFor="rating-select" className="block text-sm font-semibold text-neutral-800 mb-2">
                  Rating
                </label>
                <select
                  id="rating-select"
                  value={rating}
                  onChange={(e) => setRating(Number(e.target.value))}
                  className="w-full bg-neutral-50 border border-neutral-200 focus:border-emerald-700 focus:bg-white rounded-xl px-4 py-3 text-sm text-neutral-800 outline-none transition-all cursor-pointer"
                >
                  <option value={5}>5 - Excellent</option>
                  <option value={4}>4 - Very Good</option>
                  <option value={3}>3 - Good</option>
                  <option value={2}>2 - Fair</option>
                  <option value={1}>1 - Poor</option>
                </select>
              </div>
            </div>

            {/* Review Textarea */}
            <div>
              <label htmlFor="review-textarea" className="block text-sm font-semibold text-neutral-800 mb-2">
                Review
              </label>
              <textarea
                id="review-textarea"
                required
                rows={4}
                value={review}
                onChange={(e) => setReview(e.target.value)}
                placeholder="Write your review"
                className="w-full bg-neutral-50 border border-neutral-200 focus:border-emerald-700 focus:bg-white rounded-xl px-4 py-3 text-sm text-neutral-800 outline-none transition-all resize-none"
              />
            </div>

            {/* Submit Button */}
            <button
              type="submit"
              className="bg-emerald-800 hover:bg-emerald-900 text-white font-semibold text-sm px-7 py-3 rounded-full transition-colors cursor-pointer shadow-sm focus:ring-2 focus:ring-emerald-700/20"
            >
              Submit Review
            </button>
          </form>
        </div>
      </div>
    </section>
  );
}
