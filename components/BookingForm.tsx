import React, { useState } from 'react';

type BookingFormProps = {
  onClose?: () => void;
};

const BookingForm: React.FC<BookingFormProps> = ({ onClose }) => {
  const [formData, setFormData] = useState({
    fullName: '',
    email: '',
    companyName: '',
    phoneNumber: '',
    industry: '',
    previousVAExperience: '',
    businessLength: '',
    tasksToDelegate: '',
    businessChallenges: '',
    servicesInterestedIn: [] as string[],
    supportHours: '',
    budgetRange: '',
    communicationStyle: '',
    startDate: '',
    additionalInfo: '',
    acceptEntryLevel: [],
    discountCode: '',
    heardAboutUs: '',
  });

  const handleInputChange = (event) => {
    const { name, value, type, checked } = event.target;
    setFormData((prevFormData) => ({
      ...prevFormData,
      [name]: type === 'checkbox' ? checked : value,
    }));
  };

  const handleServiceChange = (event) => {
    const value = event.target.value;
    setFormData((prevFormData) => ({
      ...prevFormData,
      servicesInterestedIn: prevFormData.servicesInterestedIn.includes(value)
        ? prevFormData.servicesInterestedIn.filter((item) => item !== value)
        : [...prevFormData.servicesInterestedIn, value],
    }));
  };

  const handleAcceptEntryChange = (event) => {
    const value = event.target.value;
    setFormData((prevFormData) => ({
      ...prevFormData,
      acceptEntryLevel: prevFormData.acceptEntryLevel.includes(value)
        ? prevFormData.acceptEntryLevel.filter((item) => item !== value)
        : [...prevFormData.acceptEntryLevel, value],
    }));
  };

  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitSuccess, setSubmitSuccess] = useState<null | boolean>(null);

  const GAS_WEB_APP_URL ='https://script.google.com/macros/s/AKfycbw-pasoCX94xbu_DzmFIXc4SQOAk-nxLPf7oIZuGueBxsyakzVQbjzrAy-_pqgImKDTZQ/exec'; // <-- paste your deployed Apps Script URL here

  const handleSubmit = async (event) => {
    event.preventDefault();
    setIsSubmitting(true);
    setSubmitSuccess(null);

    try {
      const res = await fetch(GAS_WEB_APP_URL, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(formData),
      });

      const json = await res.json();
      if (json && json.status === 'success') {
        setSubmitSuccess(true);
        // optionally close modal after short delay
        setTimeout(() => {
          setIsSubmitting(false);
          if (onClose) onClose();
        }, 900);
      } else {
        setSubmitSuccess(false);
        setIsSubmitting(false);
        console.error('Submission error', json);
      }
    } catch (err) {
      console.error(err);
      setSubmitSuccess(false);
      setIsSubmitting(false);
    }
  };
  return (
    <form onSubmit={handleSubmit} className="max-w-3xl mx-auto bg-[rgba(255,255,255,0.03)] p-6 rounded-2xl shadow-2xl text-left text-platinum">
      <div className="flex items-start justify-between">
        <div>
          <h2 className="text-2xl font-semibold text-gray-50">Book a discovery call</h2>
          <p className="text-sm text-platinum mt-1">Please complete this form before your scheduled discovery call so we can better understand your needs.</p>
        </div>
        {onClose && (
          <button type="button" aria-label="Close" onClick={onClose} className="text-platinum hover:text-gray-300">
            ✕
          </button>
        )}
      </div>

      <div className="mt-6 grid grid-cols-1 md:grid-cols-2 gap-4">
        <label className="flex flex-col text-sm">
          <span className="text-platinum mb-1">Full Name</span>
          <input name="fullName" value={formData.fullName} onChange={handleInputChange} required className="px-3 py-2 rounded-md bg-black/40 border border-platinum/20 focus:outline-none focus:ring-2 focus:ring-baby-blue" />
        </label>
        <label className="flex flex-col text-sm">
          <span className="text-platinum mb-1">Email</span>
          <input type="email" name="email" value={formData.email} onChange={handleInputChange} required className="px-3 py-2 rounded-md bg-black/40 border border-platinum/20" />
        </label>

        <label className="flex flex-col text-sm md:col-span-2">
          <span className="text-platinum mb-1">Company Name</span>
          <input type="text" name="companyName" value={formData.companyName} onChange={handleInputChange} className="px-3 py-2 rounded-md bg-black/40 border border-platinum/20" />
        </label>

        <label className="flex flex-col text-sm">
          <span className="text-platinum mb-1">Phone</span>
          <input type="tel" name="phoneNumber" value={formData.phoneNumber} onChange={handleInputChange} className="px-3 py-2 rounded-md bg-black/40 border border-platinum/20" />
        </label>

        <label className="flex flex-col text-sm">
          <span className="text-platinum mb-1">Industry</span>
          <select name="industry" value={formData.industry} onChange={handleInputChange} className="px-3 py-2 rounded-md bg-black/40 border border-platinum/20">
            <option value="">Please select</option>
            <option value="tech">Tech</option>
            <option value="finance">Finance</option>
            <option value="healthcare">Healthcare</option>
          </select>
        </label>

        <label className="flex flex-col text-sm">
          <span className="text-platinum mb-1">Have you worked with a VA before?</span>
          <select name="previousVAExperience" value={formData.previousVAExperience} onChange={handleInputChange} className="px-3 py-2 rounded-md bg-black/40 border border-platinum/20">
            <option value="">Please select</option>
            <option value="yes">Yes</option>
            <option value="no">No</option>
          </select>
        </label>

        <label className="flex flex-col text-sm">
          <span className="text-platinum mb-1">How long have you been in business?</span>
          <input type="text" name="businessLength" value={formData.businessLength} onChange={handleInputChange} className="px-3 py-2 rounded-md bg-black/40 border border-platinum/20" />
        </label>

        <label className="flex flex-col text-sm md:col-span-2">
          <span className="text-platinum mb-1">What tasks would you wish to delegate to your VA? (bullet/number form)</span>
          <textarea name="tasksToDelegate" value={formData.tasksToDelegate} onChange={handleInputChange} rows={4} className="px-3 py-2 rounded-md bg-black/40 border border-platinum/20" />
        </label>

        <label className="flex flex-col text-sm md:col-span-2">
          <span className="text-platinum mb-1">What challenges are you currently facing in your business operations?</span>
          <textarea name="businessChallenges" value={formData.businessChallenges} onChange={handleInputChange} rows={4} className="px-3 py-2 rounded-md bg-black/40 border border-platinum/20" />
        </label>

        <fieldset className="md:col-span-2">
          <legend className="text-platinum mb-2">Which services are you most interested in? (Check all that apply)</legend>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
            {[
              ['general', 'General VA'],
              ['executive', 'Executive Assistance'],
              ['social', 'Social Media Management'],
              ['support', 'Customer Support'],
              ['automation', 'Automation & Workflow Setup'],
              ['chatbot', 'Chatbot Management'],
              ['other', 'Other'],
            ].map(([value, label]) => (
              <label key={value} className="inline-flex items-center space-x-2">
                <input type="checkbox" value={value} checked={formData.servicesInterestedIn.includes(value as string)} onChange={handleServiceChange} />
                <span className="text-platinum">{label}</span>
              </label>
            ))}
          </div>
        </fieldset>

        <label className="flex flex-col text-sm">
          <span className="text-platinum mb-1">How many hours of support do you think you'll need weekly?</span>
          <select name="supportHours" value={formData.supportHours} onChange={handleInputChange} className="px-3 py-2 rounded-md bg-black/40 border border-platinum/20">
            <option value="">Please select</option>
            <option value="20">20 hrs/week</option>
            <option value="40">40 hrs/week</option>
            <option value="project">Project-Based</option>
            <option value="notsure">Not Sure</option>
          </select>
        </label>

        <label className="flex flex-col text-sm">
          <span className="text-platinum mb-1">What is your budget range?</span>
          <input type="text" name="budgetRange" value={formData.budgetRange} onChange={handleInputChange} className="px-3 py-2 rounded-md bg-black/40 border border-platinum/20" />
        </label>

        <label className="flex flex-col text-sm">
          <span className="text-platinum mb-1">What is your preferred communication style and platform?</span>
          <input type="text" name="communicationStyle" value={formData.communicationStyle} onChange={handleInputChange} className="px-3 py-2 rounded-md bg-black/40 border border-platinum/20" />
        </label>

        <label className="flex flex-col text-sm">
          <span className="text-platinum mb-1">When would you like to get started?</span>
          <input type="date" name="startDate" value={formData.startDate} onChange={handleInputChange} className="px-3 py-2 rounded-md bg-black/40 border border-platinum/20" />
        </label>

        <label className="flex flex-col text-sm md:col-span-2">
          <span className="text-platinum mb-1">Is there anything else you'd like us to know before the call?</span>
          <textarea name="additionalInfo" value={formData.additionalInfo} onChange={handleInputChange} rows={3} className="px-3 py-2 rounded-md bg-black/40 border border-platinum/20" />
        </label>

        <fieldset className="md:col-span-2">
          <legend className="text-platinum mb-2">Do you accept entry-level VAs for the position?</legend>
          {[
            ['yes', "Yes! It's fine."],
            ['no', 'No, I want an experienced VA.'],
            ['either', 'Either way is fine with me.'],
          ].map(([value, label]) => (
            <label key={value} className="inline-flex items-center space-x-2 mr-4">
              <input type="checkbox" value={value} checked={formData.acceptEntryLevel.includes(value as string)} onChange={handleAcceptEntryChange} />
              <span className="text-platinum">{label}</span>
            </label>
          ))}
        </fieldset>

        <label className="flex flex-col text-sm">
          <span className="text-platinum mb-1">Discount code</span>
          <input type="text" name="discountCode" value={formData.discountCode} onChange={handleInputChange} className="px-3 py-2 rounded-md bg-black/40 border border-platinum/20" />
        </label>

        <label className="flex flex-col text-sm">
          <span className="text-platinum mb-1">Where did you hear about us?</span>
          <select name="heardAboutUs" value={formData.heardAboutUs} onChange={handleInputChange} className="px-3 py-2 rounded-md bg-black/40 border border-platinum/20">
            <option value="">Please select</option>
            <option value="email">Email Marketing</option>
            <option value="referral">Referral</option>
            <option value="tiktok">TikTok</option>
            <option value="facebook">Facebook</option>
            <option value="instagram">Instagram</option>
            <option value="linkedin">LinkedIn</option>
            <option value="other">Other</option>
          </select>
        </label>
      </div>

      <div className="mt-4 flex items-center justify-between">
        <p className="text-sm text-platinum">Clicking Submit confirms you're okay with receiving messages from Operis Virtual Hub.</p>
        <div className="ml-4 flex items-center space-x-3">
          {isSubmitting && <div className="text-sm text-platinum">Submitting...</div>}
          {submitSuccess === true && <div className="text-sm text-green-400">Submitted — we'll be in touch.</div>}
          {submitSuccess === false && <div className="text-sm text-rose-400">Submission failed. Try again.</div>}
          <button type="submit" disabled={isSubmitting} className="bg-baby-blue disabled:opacity-50 text-black font-semibold py-2 px-4 rounded-md shadow">Submit</button>
        </div>
      </div>
    </form>
  );
};

export default BookingForm;