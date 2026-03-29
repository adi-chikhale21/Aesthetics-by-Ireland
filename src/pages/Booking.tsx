import { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Calendar as CalendarIcon, Clock, User, CheckCircle2, ChevronRight, ChevronLeft } from 'lucide-react';

const services = [
  { id: 1, name: "Anti-Wrinkle Consultation", duration: "30 mins", price: "$50 (Redeemable)" },
  { id: 2, name: "Dermal Filler Treatment", duration: "60 mins", price: "From $349" },
  { id: 3, name: "Advanced Skin Analysis", duration: "45 mins", price: "Complimentary" },
  { id: 4, name: "Microneedling Session", duration: "75 mins", price: "$249" },
  { id: 5, name: "Vitamin B12 Boost", duration: "15 mins", price: "$49" },
];

const timeSlots = [
  "09:00 AM", "10:00 AM", "11:30 AM", "01:00 PM", "02:30 PM", "04:00 PM", "05:30 PM"
];

export default function Booking() {
  const [step, setStep] = useState(1);
  const [selectedService, setSelectedService] = useState<any>(null);
  const [selectedDate, setSelectedDate] = useState<string>("");
  const [selectedTime, setSelectedTime] = useState<string>("");
  const [formData, setFormData] = useState({ name: '', email: '', phone: '', notes: '' });

  const handleNext = () => setStep(step + 1);
  const handleBack = () => setStep(step - 1);

  const isStepValid = () => {
    if (step === 1) return selectedService !== null;
    if (step === 2) return selectedDate !== "" && selectedTime !== "";
    if (step === 3) return formData.name && formData.email && formData.phone;
    return true;
  };

  return (
    <div className="pt-32 pb-32 px-6 bg-brand-cream min-h-screen">
      <div className="max-w-4xl mx-auto space-y-12">
        <div className="text-center space-y-4">
          <span className="text-xs uppercase tracking-[0.4em] text-sage-500 font-bold">Reservation</span>
          <h1 className="text-5xl font-serif">Book Your Experience</h1>
          
          {/* Progress Bar */}
          <div className="flex items-center justify-center gap-4 pt-8">
            {[1, 2, 3, 4].map(i => (
              <div 
                key={i} 
                className={`h-1 w-12 rounded-full transition-all duration-500 ${
                  step >= i ? "bg-sage-900" : "bg-sage-200"
                }`}
              />
            ))}
          </div>
        </div>

        <div className="bg-white rounded-[3rem] shadow-xl overflow-hidden min-h-[500px] flex flex-col">
          <div className="p-8 md:p-12 flex-grow">
            <AnimatePresence mode="wait">
              {step === 1 && (
                <motion.div 
                  key="step1"
                  initial={{ opacity: 0, x: 20 }}
                  animate={{ opacity: 1, x: 0 }}
                  exit={{ opacity: 0, x: -20 }}
                  className="space-y-8"
                >
                  <h2 className="text-3xl font-serif">Select a Service</h2>
                  <div className="grid grid-cols-1 gap-4">
                    {services.map(service => (
                      <button
                        key={service.id}
                        onClick={() => setSelectedService(service)}
                        className={`flex items-center justify-between p-6 rounded-2xl border-2 transition-all text-left ${
                          selectedService?.id === service.id 
                            ? "border-sage-900 bg-sage-50" 
                            : "border-sage-100 hover:border-brand-sage"
                        }`}
                      >
                        <div className="space-y-1">
                          <p className="font-serif text-xl">{service.name}</p>
                          <div className="flex items-center gap-4 text-xs text-sage-500 uppercase tracking-widest">
                            <span className="flex items-center gap-1"><Clock size={12} /> {service.duration}</span>
                            <span>{service.price}</span>
                          </div>
                        </div>
                        {selectedService?.id === service.id && <CheckCircle2 className="text-sage-900" />}
                      </button>
                    ))}
                  </div>
                </motion.div>
              )}

              {step === 2 && (
                <motion.div 
                  key="step2"
                  initial={{ opacity: 0, x: 20 }}
                  animate={{ opacity: 1, x: 0 }}
                  exit={{ opacity: 0, x: -20 }}
                  className="space-y-8"
                >
                  <h2 className="text-3xl font-serif">Choose Date & Time</h2>
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-12">
                    <div className="space-y-4">
                      <label className="text-xs uppercase tracking-widest font-bold text-sage-500">Select Date</label>
                      <input 
                        type="date" 
                        value={selectedDate}
                        onChange={(e) => setSelectedDate(e.target.value)}
                        className="w-full p-4 rounded-xl border border-sage-200 focus:outline-none focus:border-sage-900"
                        min={new Date().toISOString().split('T')[0]}
                      />
                    </div>
                    <div className="space-y-4">
                      <label className="text-xs uppercase tracking-widest font-bold text-sage-500">Available Times</label>
                      <div className="grid grid-cols-2 gap-3">
                        {timeSlots.map(time => (
                          <button
                            key={time}
                            onClick={() => setSelectedTime(time)}
                            className={`p-3 rounded-xl text-sm border transition-all ${
                              selectedTime === time 
                                ? "bg-sage-900 text-white border-sage-900" 
                                : "border-sage-100 hover:border-brand-sage"
                            }`}
                          >
                            {time}
                          </button>
                        ))}
                      </div>
                    </div>
                  </div>
                </motion.div>
              )}

              {step === 3 && (
                <motion.div 
                  key="step3"
                  initial={{ opacity: 0, x: 20 }}
                  animate={{ opacity: 1, x: 0 }}
                  exit={{ opacity: 0, x: -20 }}
                  className="space-y-8"
                >
                  <h2 className="text-3xl font-serif">Your Details</h2>
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    <div className="space-y-2">
                      <label className="text-xs uppercase tracking-widest font-bold text-sage-500">Full Name</label>
                      <input 
                        type="text" 
                        placeholder="John Doe"
                        value={formData.name}
                        onChange={(e) => setFormData({...formData, name: e.target.value})}
                        className="w-full p-4 rounded-xl border border-sage-200 focus:outline-none focus:border-sage-900"
                      />
                    </div>
                    <div className="space-y-2">
                      <label className="text-xs uppercase tracking-widest font-bold text-sage-500">Email Address</label>
                      <input 
                        type="email" 
                        placeholder="john@example.com"
                        value={formData.email}
                        onChange={(e) => setFormData({...formData, email: e.target.value})}
                        className="w-full p-4 rounded-xl border border-sage-200 focus:outline-none focus:border-sage-900"
                      />
                    </div>
                    <div className="space-y-2">
                      <label className="text-xs uppercase tracking-widest font-bold text-sage-500">Phone Number</label>
                      <input 
                        type="tel" 
                        placeholder="+1 (555) 000-0000"
                        value={formData.phone}
                        onChange={(e) => setFormData({...formData, phone: e.target.value})}
                        className="w-full p-4 rounded-xl border border-sage-200 focus:outline-none focus:border-sage-900"
                      />
                    </div>
                    <div className="space-y-2 md:col-span-2">
                      <label className="text-xs uppercase tracking-widest font-bold text-sage-500">Special Requests</label>
                      <textarea 
                        rows={3}
                        placeholder="Any specific concerns or questions?"
                        value={formData.notes}
                        onChange={(e) => setFormData({...formData, notes: e.target.value})}
                        className="w-full p-4 rounded-xl border border-sage-200 focus:outline-none focus:border-sage-900"
                      />
                    </div>
                  </div>
                </motion.div>
              )}

              {step === 4 && (
                <motion.div 
                  key="step4"
                  initial={{ opacity: 0, scale: 0.9 }}
                  animate={{ opacity: 1, scale: 1 }}
                  className="text-center space-y-8 py-12"
                >
                  <div className="w-24 h-24 bg-brand-sage/20 text-sage-700 rounded-full flex items-center justify-center mx-auto">
                    <CheckCircle2 size={48} />
                  </div>
                  <div className="space-y-2">
                    <h2 className="text-4xl font-serif">Booking Confirmed!</h2>
                    <p className="text-sage-600">We've sent a confirmation email to {formData.email}</p>
                  </div>
                  <div className="bg-brand-cream p-8 rounded-3xl max-w-sm mx-auto text-left space-y-4">
                    <div className="flex justify-between text-sm">
                      <span className="text-sage-500">Service</span>
                      <span className="font-bold">{selectedService.name}</span>
                    </div>
                    <div className="flex justify-between text-sm">
                      <span className="text-sage-500">Date</span>
                      <span className="font-bold">{selectedDate}</span>
                    </div>
                    <div className="flex justify-between text-sm">
                      <span className="text-sage-500">Time</span>
                      <span className="font-bold">{selectedTime}</span>
                    </div>
                  </div>
                  <button 
                    onClick={() => window.location.href = '/'}
                    className="text-sage-900 font-bold uppercase tracking-widest text-xs hover:underline"
                  >
                    Return to Home
                  </button>
                </motion.div>
              )}
            </AnimatePresence>
          </div>

          {step < 4 && (
            <div className="p-8 bg-sage-50 border-t border-sage-100 flex justify-between items-center">
              <button
                onClick={handleBack}
                disabled={step === 1}
                className={`flex items-center gap-2 text-xs uppercase tracking-widest font-bold transition-all ${
                  step === 1 ? "opacity-0 pointer-events-none" : "text-sage-600 hover:text-sage-900"
                }`}
              >
                <ChevronLeft size={16} /> Back
              </button>
              <button
                onClick={handleNext}
                disabled={!isStepValid()}
                className={`flex items-center gap-2 bg-sage-900 text-white px-8 py-4 rounded-full text-xs uppercase tracking-widest font-bold transition-all ${
                  !isStepValid() ? "opacity-50 cursor-not-allowed" : "hover:bg-sage-800 shadow-lg"
                }`}
              >
                {step === 3 ? "Confirm Booking" : "Continue"} <ChevronRight size={16} />
              </button>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
