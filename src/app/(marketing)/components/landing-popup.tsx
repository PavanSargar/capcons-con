'use client';

import { cn, getImageUrl } from '@/lib';

import React, { useCallback, useEffect, useMemo, useState } from 'react';

import Image from 'next/image';

import { add, format, startOfDay } from 'date-fns';
import { AlertCircle, Calendar, Loader2 } from 'lucide-react';

import { CustomButton } from '@/components/custom';
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
} from '@/components/ui/dialog';
import { Input } from '@/components/ui/input';

import { type AvailableSlot, calendarApi } from '@/lib/api/handlers/calendar';

type Props = {
  open: boolean;
  onOpenChange: (open: boolean) => void;
};

interface FormattedTimeSlot {
  id: string;
  date: string;
  day: string;
  time: string;
  startTime: string;
  endTime: string;
}

interface MeetingForm {
  name: string;
  email: string;
}

type Step = 'slots' | 'form' | 'success';

const getNext7Days = (): string[] => {
  const days: string[] = [];
  const today = startOfDay(new Date());

  for (let i = 1; i <= 7; i++) {
    const date = add(today, { days: i });
    days.push(format(date, 'yyyy-MM-dd'));
  }

  return days;
};

const SlotGrid = ({
  slots,
  selectedSlot,
  onSlotSelect,
  loading,
  error,
}: {
  slots: FormattedTimeSlot[];
  selectedSlot: FormattedTimeSlot | null;
  onSlotSelect: (slot: FormattedTimeSlot) => void;
  loading: boolean;
  error: boolean;
}) => {
  if (loading) {
    return (
      <div className="flex items-center justify-center py-6 sm:py-8">
        <Loader2 className="h-6 w-6 animate-spin text-purple-500 sm:h-8 sm:w-8" />
        <span className="ml-2 text-sm text-[#A5A5A5] sm:text-base">
          Loading available slots...
        </span>
      </div>
    );
  }

  if (error) {
    return (
      <div className="flex flex-col items-center justify-center py-6 text-center sm:py-8">
        <AlertCircle className="mb-3 h-8 w-8 text-red-400 sm:mb-4 sm:h-12 sm:w-12" />
        <p className="mb-2 text-sm text-[#A5A5A5] sm:text-base">
          Unable to load available time slots
        </p>
        <p className="text-xs text-[#A5A5A5] sm:text-sm">
          Please try refreshing or contact support
        </p>
      </div>
    );
  }

  if (slots.length === 0) {
    return (
      <div className="flex flex-col items-center justify-center py-6 text-center sm:py-8">
        <Calendar className="mb-3 h-8 w-8 text-gray-300 sm:mb-4 sm:h-12 sm:w-12" />
        <p className="mb-2 text-sm text-[#A5A5A5] sm:text-base">
          No available time slots
        </p>
        <p className="text-xs text-[#A5A5A5] sm:text-sm">
          Please check back later for new availability
        </p>
      </div>
    );
  }

  return (
    <div className="grid grid-cols-1 gap-2 sm:grid-cols-2 sm:gap-3 lg:gap-4">
      {slots.map((slot) => (
        <button
          key={slot.id}
          onClick={() => onSlotSelect(slot)}
          className={`3xl:p-6 rounded-lg border p-3 text-left transition-all duration-200 sm:p-4 lg:max-w-[312px] lg:p-4 xl:p-5 2xl:p-5 ${
            selectedSlot?.id === slot.id
              ? 'border-purple-500 bg-purple-50'
              : 'border-[#A5A5A5] hover:border-gray-300'
          }`}
        >
          <div className="3xl:gap-4 mb-1 flex items-center gap-1 sm:gap-2 lg:gap-2 xl:gap-3 2xl:gap-3">
            <span className="3xl:text-2xl text-xs font-bold text-[#2E134D] sm:text-sm lg:text-lg xl:text-xl 2xl:text-xl">
              {slot.day}, {slot.date}
            </span>
          </div>
          <div className="3xl:text-xl flex items-center gap-1 text-xs font-medium text-[#A5A5A5] sm:text-sm lg:text-base xl:text-lg 2xl:text-lg">
            <Calendar className="h-3 w-3 text-[#A5A5A5] sm:h-4 sm:w-4" />
            {slot.time}
          </div>
        </button>
      ))}
    </div>
  );
};

// Meeting form component
const MeetingForm = ({
  form,
  onFormChange,
  selectedSlot,
}: {
  form: MeetingForm;
  onFormChange: (form: MeetingForm) => void;
  selectedSlot: FormattedTimeSlot | null;
}) => {
  return (
    <div className="mt-4 space-y-3 sm:mt-5 sm:space-y-4 lg:mt-6">
      <div>
        <label className="mb-1 block text-left text-xs font-medium text-[#2E134D] sm:mb-2 sm:text-sm lg:text-base">
          Full Name
        </label>
        <Input
          type="text"
          value={form.name}
          onChange={(e) => onFormChange({ ...form, name: e.target.value })}
          placeholder="Enter your full name"
          className="w-full text-sm sm:text-base"
        />
      </div>
      <div>
        <label className="mb-1 block text-left text-xs font-medium text-[#2E134D] sm:mb-2 sm:text-sm lg:text-base">
          Email Address
        </label>
        <Input
          type="email"
          value={form.email}
          onChange={(e) => onFormChange({ ...form, email: e.target.value })}
          placeholder="Enter your email address"
          className="w-full text-sm sm:text-base"
        />
      </div>
      {selectedSlot && (
        <div className="rounded-lg bg-purple-50 p-2 sm:p-3">
          <p className="text-left text-xs font-medium text-[#2E134D] sm:text-sm lg:text-base">
            Selected Time: {selectedSlot.day}, {selectedSlot.date} at{' '}
            {selectedSlot.time}
          </p>
        </div>
      )}
    </div>
  );
};

const SuccessMessage = ({
  selectedSlot,
}: {
  selectedSlot: FormattedTimeSlot | null;
}) => {
  return (
    <div className="mt-4 text-center sm:mt-5 lg:mt-6">
      <div className="rounded-lg bg-green-50 p-4 sm:p-5 lg:p-6">
        <div className="mb-3 text-2xl text-green-600 sm:mb-4 sm:text-3xl lg:text-4xl">
          ✓
        </div>
        <p className="text-sm font-medium text-[#2E134D] sm:text-base lg:text-lg">
          Your meeting has been scheduled for {selectedSlot?.day},{' '}
          {selectedSlot?.date} at {selectedSlot?.time}
        </p>
      </div>
    </div>
  );
};

const LandingPopup = ({ open, onOpenChange }: Props) => {
  const [selectedSlot, setSelectedSlot] = useState<FormattedTimeSlot | null>(
    null
  );
  const [availableSlots, setAvailableSlots] = useState<FormattedTimeSlot[]>([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(false);
  const [step, setStep] = useState<Step>('slots');
  const [meetingForm, setMeetingForm] = useState<MeetingForm>({
    name: '',
    email: '',
  });
  const [submitting, setSubmitting] = useState(false);

  const resetState = useCallback(() => {
    setStep('slots');
    setSelectedSlot(null);
    setMeetingForm({ name: '', email: '' });
    setError(false);
  }, []);

  const loadAvailableSlots = useCallback(async () => {
    setLoading(true);
    setError(false);

    try {
      const next7Days = getNext7Days();
      const allSlots: FormattedTimeSlot[] = [];

      const slotPromises = next7Days.map(async (date) => {
        try {
          const response = await calendarApi.getAvailableSlots(date);
          return response.availableSlots.map(
            (slot: AvailableSlot, index: number) => ({
              id: `${date}-${index}`,
              date: format(new Date(date), 'MMM dd, yyyy'),
              day: format(new Date(date), 'EEE'),
              time: `${slot.time} - ${format(add(new Date(slot.startTime), { minutes: 20 }), 'HH:mm')} UTC`,
              startTime: slot.startTime,
              endTime: slot.endTime,
            })
          );
        } catch (error) {
          console.error(`Error loading slots for ${date}:`, error);
          return [];
        }
      });

      const results = await Promise.all(slotPromises);
      const flatResults = results.flat();

      flatResults.forEach((slot) => {
        const slotsForDay = allSlots.filter((s) => s.date === slot.date);
        if (slotsForDay.length < 2 && allSlots.length < 4) {
          allSlots.push(slot);
        }
      });

      setAvailableSlots(allSlots);
    } catch (error) {
      console.error('Error loading available slots:', error);
      setAvailableSlots([]);
      setError(true);
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    if (open && step === 'slots') {
      loadAvailableSlots();
    }
    if (!open) {
      resetState();
    }
  }, [open, step, loadAvailableSlots, resetState]);

  const handleSlotSelect = useCallback((slot: FormattedTimeSlot) => {
    setSelectedSlot(slot);
  }, []);

  const handleSelectDateTime = useCallback(() => {
    if (selectedSlot) {
      setStep('form');
    }
  }, [selectedSlot]);

  const handleFormSubmit = useCallback(async () => {
    if (!selectedSlot || !meetingForm.name || !meetingForm.email) return;

    setSubmitting(true);
    try {
      const response = await calendarApi.createMeeting({
        startTime: selectedSlot.startTime,
        endTime: selectedSlot.endTime,
        attendeeEmail: meetingForm.email,
        attendeeName: meetingForm.name,
        description: 'CapCons platform demo and overview',
      });

      if (response.success) {
        setStep('success');
      } else {
        console.error('Failed to create meeting:', response.message);
        alert('Failed to schedule meeting. Please try again.');
      }
    } catch (error) {
      console.error('Error creating meeting:', error);
      alert('Failed to schedule meeting. Please try again.');
    } finally {
      setSubmitting(false);
    }
  }, [selectedSlot, meetingForm]);

  const handleSkip = useCallback(() => {
    onOpenChange(false);
  }, [onOpenChange]);

  const handleBack = useCallback(() => {
    if (step === 'form') {
      setStep('slots');
    }
  }, [step]);

  const stepContent = useMemo(() => {
    const titles = {
      slots: 'Can I show you around?',
      form: 'Tell us about yourself',
      success: 'Meeting Scheduled!',
    };

    const subtitles = {
      slots:
        "Welcome to CapCons! If its helpful, I'd love to give you a live overview of how your CapCons Network works.",
      form: "We'll send you calendar invite and meeting details.",
      success: 'Check your email for the calendar invite and meeting link.',
    };

    return { title: titles[step], subtitle: subtitles[step] };
  }, [step]);

  const isFormValid = useMemo(() => {
    return meetingForm.name.trim() && meetingForm.email.trim();
  }, [meetingForm]);

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="font-primary scrollbar-hide h-full  lg:h-[100vh] max-w-[100vw] overflow-y-scroll border border-none bg-transparent p-4 focus:border-none active:border-none sm:p-6 xl:w-[700px]! xl:max-w-full 2xl:w-[750px]!">
        <div className="flex h-full w-full items-center justify-center 2xl:w-[700px]!">
          <div className="relative w-full max-w-[90vw] sm:max-w-md lg:max-w-xl xl:w-[650px]! xl:max-w-full 2xl:w-[700px]!">
            <div className="3xl:gap-[36px] relative flex w-full flex-col gap-4 rounded-lg bg-white p-4 sm:p-5 lg:gap-5 lg:p-5 xl:gap-6 xl:p-6 2xl:gap-[32px] 2xl:p-8">
              <div className="absolute top-0 left-1/2 flex -translate-x-1/2 -translate-y-1/2 justify-center">
                <Image
                  src={getImageUrl('marketing/landing/avatar-popup.svg')}
                  alt="avatar"
                  width={80}
                  height={80}
                  className="sm:h-[90px] sm:w-[90px] lg:h-[100px] lg:w-[100px]"
                />
              </div>

              <DialogHeader className="mt-10 space-y-2 sm:mt-12 lg:mt-10 xl:mt-12 2xl:mt-[50px]">
                <DialogTitle className="font-primary text-center text-lg font-bold text-purple-900 sm:text-xl lg:text-2xl xl:text-3xl">
                  {stepContent.title}
                </DialogTitle>
                <p className="font-primary text-center text-sm leading-normal font-bold text-[#A5A5A5] sm:text-base lg:text-lg xl:text-xl">
                  {stepContent.subtitle}
                </p>
              </DialogHeader>

              {step === 'slots' && (
                <div className="mt-4 sm:mt-5 lg:mt-6">
                  <SlotGrid
                    slots={availableSlots}
                    selectedSlot={selectedSlot}
                    onSlotSelect={handleSlotSelect}
                    loading={loading}
                    error={error}
                  />
                </div>
              )}

              {step === 'form' && (
                <MeetingForm
                  form={meetingForm}
                  onFormChange={setMeetingForm}
                  selectedSlot={selectedSlot}
                />
              )}

              {step === 'success' && (
                <SuccessMessage selectedSlot={selectedSlot} />
              )}

              <div
                className={cn(
                  'mt-4 flex flex-col items-center justify-center gap-2 sm:mt-5 sm:gap-3 lg:mt-6',
                  step === 'form' && 'items-start'
                )}
              >
                {step === 'slots' && (
                  <CustomButton
                    variant="secondary"
                    onClick={handleSelectDateTime}
                    disabled={!selectedSlot || loading}
                    className="3xl:text-xl w-fit rounded-[20px] py-2 text-sm font-medium text-white sm:rounded-[24px] sm:py-3 sm:text-base lg:h-[48px] lg:rounded-[40px] lg:text-base xl:text-lg 2xl:text-lg"
                  >
                    Select your date and time
                  </CustomButton>
                )}

                {step === 'form' && (
                  <div
                    className={cn(
                      'flex gap-2 sm:gap-3',
                      step === 'form' && 'justify-start'
                    )}
                  >
                    <CustomButton
                      variant="ghost"
                      onClick={handleBack}
                      className="3xl:text-xl w-fit rounded-[20px] py-2 text-sm font-medium sm:rounded-[24px] sm:py-3 sm:text-base lg:h-[48px] lg:rounded-[40px] lg:text-base xl:text-lg 2xl:text-lg"
                    >
                      Back
                    </CustomButton>
                    <CustomButton
                      variant="secondary"
                      onClick={handleFormSubmit}
                      disabled={!isFormValid || submitting}
                      className="3xl:text-xl w-fit rounded-[20px] py-2 text-sm font-medium text-white sm:rounded-[24px] sm:py-3 sm:text-base lg:h-[48px] lg:rounded-[40px] lg:text-base xl:text-lg 2xl:text-lg"
                    >
                      {submitting ? (
                        <>
                          <Loader2 className="mr-2 h-3 w-3 animate-spin sm:h-4 sm:w-4" />
                          Scheduling...
                        </>
                      ) : (
                        'Schedule Meeting'
                      )}
                    </CustomButton>
                  </div>
                )}

                {step === 'success' && (
                  <CustomButton
                    variant="secondary"
                    onClick={handleSkip}
                    className="3xl:text-xl w-fit rounded-[20px] py-2 text-sm font-medium text-white sm:rounded-[24px] sm:py-3 sm:text-base lg:h-[48px] lg:rounded-[40px] lg:text-base xl:text-lg 2xl:text-lg"
                  >
                    Done
                  </CustomButton>
                )}
              </div>
            </div>

            <div className="absolute right-0 bottom-0 flex justify-center p-3 sm:p-4 lg:p-6">
              <CustomButton
                className="rounded-none bg-[#F0F0F0] px-2 py-1 text-xs font-medium text-[#A5A5A5] sm:px-3 sm:py-1.5 sm:text-sm lg:h-[48px] lg:px-4 lg:py-2 lg:text-sm xl:px-5 xl:py-2.5 2xl:px-6 2xl:py-3 2xl:text-sm"
                variant="ghost"
                onClick={handleSkip}
              >
                Skip
              </CustomButton>
            </div>
          </div>
        </div>
      </DialogContent>
    </Dialog>
  );
};

export default LandingPopup;
