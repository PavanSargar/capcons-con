'use client';

import React, { useState } from 'react';

import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';

import { sendGTMEvent, GTM_EVENTS } from '@/lib/tracking';

interface ContactFormProps {}

const ContactForm = ({}: ContactFormProps) => {
  const [formData, setFormData] = useState({
    firstName: '',
    lastName: '',
    phone: '',
    email: '',
    purpose: '',
    message: '',
    agreeToPolicy: false,
  });

  const handleInputChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>
  ) => {
    const { name, value, type } = e.target;
    setFormData((prev) => ({
      ...prev,
      [name]:
        type === 'checkbox' ? (e.target as HTMLInputElement).checked : value,
    }));
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    
    sendGTMEvent({ 
      event: GTM_EVENTS.CONTACT.FORM_SUBMIT,
      form_type: 'contact_us',
      has_first_name: formData.firstName.length > 0,
      has_last_name: formData.lastName.length > 0,
      has_phone: formData.phone.length > 0,
      has_email: formData.email.length > 0,
      has_purpose: formData.purpose.length > 0,
      has_message: formData.message.length > 0,
      agreed_to_policy: formData.agreeToPolicy,
      purpose: formData.purpose
    });
    
    
    setTimeout(() => {
      sendGTMEvent({ 
        event: GTM_EVENTS.CONTACT.FORM_SUBMIT_SUCCESS,
        form_type: 'contact_us'
      });
    }, 1000);
  };

  return (
    <div className="w-full">
      <div className="mb-8">
        <h2 className="font-primary text-primary text-[16px] leading-[40px] font-bold lg:text-[32px]">
          Get in touch
        </h2>
        <span className="font-secondary text-[14px] leading-[24px] font-medium text-[#A5A5A5] lg:text-[16px]">
          We'd love to hear from you. Please fill out this form.
        </span>
      </div>

      <form onSubmit={handleSubmit} className="space-y-6">
        <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
          <div className="space-y-2">
            <label
              htmlFor="firstName"
              className="font-secondary block text-[14px] leading-[24px] font-medium text-[#400E4D] lg:text-[20px]"
            >
              First name
            </label>
            <Input
              id="firstName"
              name="firstName"
              type="text"
              placeholder="First name"
              value={formData.firstName}
              onChange={handleInputChange}
              className="font-secondary placeholder:font-secondary h-[34px] w-full rounded-[4px] border border-[#A5A5A5] p-[12px] text-[14px] leading-[24px] font-medium placeholder:text-[14px] placeholder:text-[#A5A5A5] lg:h-[48px] lg:text-[20px] lg:placeholder:text-[20px]"
              required
            />
          </div>
          <div className="space-y-2">
            <label
              htmlFor="lastName"
              className="font-secondary block text-[14px] leading-[24px] font-medium text-[#400E4D] lg:text-[20px]"
            >
              Last name
            </label>
            <Input
              id="lastName"
              name="lastName"
              type="text"
              placeholder="Last name"
              value={formData.lastName}
              onChange={handleInputChange}
              className="font-secondary placeholder:font-secondary h-[34px] w-full rounded-[4px] border border-[#A5A5A5] p-[12px] text-[14px] leading-[24px] font-medium placeholder:text-[14px] placeholder:text-[#A5A5A5] lg:h-[48px] lg:text-[20px] lg:placeholder:text-[20px]"
              required
            />
          </div>
        </div>

        <div className="space-y-2">
          <label
            htmlFor="phone"
            className="font-secondary block text-[14px] leading-[24px] font-medium text-[#400E4D] lg:text-[20px]"
          >
            Phone number
          </label>
          <div className="flex gap-1">
            <div className="font-secondary placeholder:font-secondary h-[34px] w-fit rounded-[4px] border border-[#A5A5A5] p-[12px] text-[14px] leading-[24px] font-medium text-[#A5A5A5] placeholder:text-[14px] lg:h-[48px] lg:text-[20px] lg:placeholder:text-[20px]">
              +91
            </div>
            <Input
              id="phone"
              name="phone"
              type="tel"
              placeholder="00000-00000"
              value={formData.phone}
              onChange={handleInputChange}
              className="font-secondary placeholder:font-secondary h-[34px] w-full rounded-[4px] border border-[#A5A5A5] p-[12px] text-[14px] leading-[24px] font-medium placeholder:text-[14px] placeholder:text-[#A5A5A5] lg:h-[48px] lg:text-[20px] lg:placeholder:text-[20px]"
              required
            />
          </div>
        </div>

        <div className="space-y-2">
          <label
            htmlFor="email"
            className="font-secondary block text-[14px] leading-[24px] font-medium text-[#400E4D] lg:text-[20px]"
          >
            Email
          </label>
          <Input
            id="email"
            name="email"
            type="email"
            placeholder="you@company.com"
            value={formData.email}
            onChange={handleInputChange}
            className="font-secondary placeholder:font-secondary h-[34px] w-full rounded-[4px] border border-[#A5A5A5] p-[12px] text-[14px] leading-[24px] font-medium placeholder:text-[14px] placeholder:text-[#A5A5A5] lg:h-[48px] lg:text-[20px] lg:placeholder:text-[20px]"
            required
          />
        </div>

        <div className="space-y-2">
          <label
            htmlFor="purpose"
            className="font-secondary block text-[14px] leading-[24px] font-medium text-[#400E4D] lg:text-[20px]"
          >
            Purpose
          </label>
          <Input
            id="purpose"
            name="purpose"
            type="text"
            placeholder="Your intent"
            value={formData.purpose}
            onChange={handleInputChange}
            className="font-secondary placeholder:font-secondary h-[34px] w-full rounded-[4px] border border-[#A5A5A5] p-[12px] text-[14px] leading-[24px] font-medium placeholder:text-[14px] placeholder:text-[#A5A5A5] lg:h-[48px] lg:text-[20px] lg:placeholder:text-[20px]"
            required
          />
        </div>

        <div className="space-y-2">
          <label
            htmlFor="message"
            className="font-secondary block text-[14px] leading-[24px] font-medium text-[#400E4D] lg:text-[20px]"
          >
            Message
          </label>
          <textarea
            id="message"
            name="message"
            rows={5}
            placeholder="Leave us a message..."
            value={formData.message}
            onChange={handleInputChange}
            className="font-secondary placeholder:font-secondary w-full rounded-[4px] border border-[#A5A5A5] p-[12px] text-[14px] leading-[24px] font-medium placeholder:text-[14px] placeholder:text-[#A5A5A5] lg:text-[20px] lg:placeholder:text-[20px]"
            required
          />
        </div>

        <div className="flex items-start space-x-3">
          <input
            id="agreeToPolicy"
            name="agreeToPolicy"
            type="checkbox"
            checked={formData.agreeToPolicy}
            onChange={handleInputChange}
            className="h-[16px] w-[16px] rounded-[4px] border border-[#A5A5A5] p-[12px]"
            required
          />
          <label
            htmlFor="agreeToPolicy"
            className="font-secondary block text-[12px] leading-[24px] font-medium text-[#400E4D]"
          >
            You agree to our friendly privacy policy.
          </label>
        </div>

        <div className="flex justify-center lg:items-center lg:flex-none">
          <Button
            type="submit"
            className="bg-primary-blue-gem font-secondary hover:bg-primary-blue-gem/90 h-[32px] lg:h-[56px] w-fit lg:w-full rounded-[30px] px-[12px] py-[8px] text-[12px] leading-[24px] font-medium text-white lg:p-[16px] lg:text-[20px]"
            disabled={!formData.agreeToPolicy}
          >
            Send Message
          </Button>
        </div>
      </form>
    </div>
  );
};

export default ContactForm;
