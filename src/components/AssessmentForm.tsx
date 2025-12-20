'use client';

import { useState } from 'react';
import { Button } from './ui/Button';
import { User, Mail, Info, CheckCircle } from 'lucide-react';

export function AssessmentForm() {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    age: '',
    gender: '',
    frame: '',
    skin: '',
    digestion: '',
    sleep: ''
  });

  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isSuccess, setIsSuccess] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);

    try {
      const response = await fetch('/api/submit', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify(formData),
      });

      const result = await response.json();

      if (result.success) {
        setIsSuccess(true);
      } else {
        console.error('Submission error:', result.error);
        alert('Failed to submit assessment: ' + (result.error || 'Unknown error'));
      }
    } catch (error) {
      console.error('Error submitting form:', error);
      alert('An error occurred. Please try again.');
    } finally {
      setIsSubmitting(false);
    }
  };

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
  };

  if (isSuccess) {
    return (
      <div className="text-center py-12">
        <div className="w-16 h-16 bg-green-100 text-green-600 rounded-full flex items-center justify-center mx-auto mb-6">
          <CheckCircle className="w-8 h-8" />
        </div>
        <h3 className="text-2xl font-serif font-bold text-ayurveda-earth mb-2">Assessment Completed!</h3>
        <p className="text-gray-600 mb-8">Thank you for submitting your assessment. We are generating your personalized profile.</p>
        <Button onClick={() => setIsSuccess(false)} variant="outline">Start New Assessment</Button>
      </div>
    );
  }

  return (
    <form onSubmit={handleSubmit} className="space-y-8">

      {/* Personal Info Section */}
      <div className="space-y-4">
        <h3 className="text-lg font-serif font-semibold text-ayurveda-brown border-b border-gray-100 pb-2 flex items-center gap-2">
          <User className="w-4 h-4 text-ayurveda-saffron" /> Personal Information
        </h3>
        <div className="grid md:grid-cols-2 gap-4">
          <div className="space-y-2">
            <label className="block text-sm font-medium text-gray-700">Name</label>
            <div className="relative">
              <User className="absolute left-3 top-2.5 h-5 w-5 text-gray-400" />
              <input
                type="text"
                name="name"
                value={formData.name}
                onChange={handleChange}
                className="w-full pl-10 pr-4 py-2 border border-gray-200 rounded-lg focus:ring-2 focus:ring-ayurveda-earth/20 focus:border-ayurveda-earth transition-all outline-none"
                placeholder="Your full name"
                required
              />
            </div>
          </div>

          <div className="space-y-2">
            <label className="block text-sm font-medium text-gray-700">Email</label>
            <div className="relative">
              <Mail className="absolute left-3 top-2.5 h-5 w-5 text-gray-400" />
              <input
                type="email"
                name="email"
                value={formData.email}
                onChange={handleChange}
                className="w-full pl-10 pr-4 py-2 border border-gray-200 rounded-lg focus:ring-2 focus:ring-ayurveda-earth/20 focus:border-ayurveda-earth transition-all outline-none"
                placeholder="you@example.com"
                required
              />
            </div>
          </div>

          <div className="space-y-2">
            <label className="block text-sm font-medium text-gray-700">Age</label>
            <input
              type="number"
              name="age"
              value={formData.age}
              onChange={handleChange}
              className="w-full px-4 py-2 border border-gray-200 rounded-lg focus:ring-2 focus:ring-ayurveda-earth/20 focus:border-ayurveda-earth transition-all outline-none"
              placeholder="Years"
              min="0"
              max="120"
              required
            />
          </div>

          <div className="space-y-2">
            <label className="block text-sm font-medium text-gray-700">Gender</label>
            <select
              name="gender"
              value={formData.gender}
              onChange={handleChange}
              className="w-full px-4 py-2 border border-gray-200 rounded-lg focus:ring-2 focus:ring-ayurveda-earth/20 focus:border-ayurveda-earth transition-all outline-none bg-white"
              required
            >
              <option value="">Select gender</option>
              <option value="male">Male</option>
              <option value="female">Female</option>
              <option value="other">Other</option>
            </select>
          </div>
        </div>
      </div>

      {/* Body Constitution Section */}
      <div className="space-y-4">
        <h3 className="text-lg font-serif font-semibold text-ayurveda-brown border-b border-gray-100 pb-2 flex items-center gap-2">
          <Info className="w-4 h-4 text-ayurveda-saffron" /> Physical Constitution
        </h3>

        <div className="grid md:grid-cols-2 gap-6">
          <div className="space-y-2">
            <label className="block text-sm font-medium text-gray-700">Body Frame</label>
            <select
              name="frame"
              value={formData.frame}
              onChange={handleChange}
              className="w-full px-4 py-2 border border-gray-200 rounded-lg focus:ring-2 focus:ring-ayurveda-earth/20 focus:border-ayurveda-earth transition-all outline-none bg-white"
              required
            >
              <option value="">Select your body frame</option>
              <option value="thin">Thin, bony, small joints (Vata)</option>
              <option value="medium">Medium, moderate muscle (Pitta)</option>
              <option value="large">Large, sturdy, heavy (Kapha)</option>
            </select>
          </div>

          <div className="space-y-2">
            <label className="block text-sm font-medium text-gray-700">Skin Type</label>
            <select
              name="skin"
              value={formData.skin}
              onChange={handleChange}
              className="w-full px-4 py-2 border border-gray-200 rounded-lg focus:ring-2 focus:ring-ayurveda-earth/20 focus:border-ayurveda-earth transition-all outline-none bg-white"
              required
            >
              <option value="">Select your skin type</option>
              <option value="dry">Dry, rough, cool (Vata)</option>
              <option value="sensitive">Sensitive, oily T-zone (Pitta)</option>
              <option value="oily">Oily, smooth, moist (Kapha)</option>
            </select>
          </div>

          <div className="space-y-2">
            <label className="block text-sm font-medium text-gray-700">Digestion</label>
            <select
              name="digestion"
              value={formData.digestion}
              onChange={handleChange}
              className="w-full px-4 py-2 border border-gray-200 rounded-lg focus:ring-2 focus:ring-ayurveda-earth/20 focus:border-ayurveda-earth transition-all outline-none bg-white"
              required
            >
              <option value="">Select your digestion</option>
              <option value="irregular">Irregular, gas, bloating (Vata)</option>
              <option value="strong">Strong, intense hunger (Pitta)</option>
              <option value="slow">Slow, heavy (Kapha)</option>
            </select>
          </div>

          <div className="space-y-2">
            <label className="block text-sm font-medium text-gray-700">Sleep Pattern</label>
            <select
              name="sleep"
              value={formData.sleep}
              onChange={handleChange}
              className="w-full px-4 py-2 border border-gray-200 rounded-lg focus:ring-2 focus:ring-ayurveda-earth/20 focus:border-ayurveda-earth transition-all outline-none bg-white"
              required
            >
              <option value="">Select your sleep pattern</option>
              <option value="light">Light, interrupted (Vata)</option>
              <option value="moderate">Moderate, easy to wake (Pitta)</option>
              <option value="heavy">Deep, hard to wake (Kapha)</option>
            </select>
          </div>
        </div>
      </div>

      <div className="pt-4">
        <Button
          type="submit"
          isLoading={isSubmitting}
          className="w-full h-12 text-lg shadow-lg shadow-ayurveda-earth/20"
        >
          Calculate Dosha
        </Button>
      </div>
    </form>
  );
}