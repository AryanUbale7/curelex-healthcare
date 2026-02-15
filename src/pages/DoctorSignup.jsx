import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { User, Activity, Stethoscope, FileBadge, Building, MapPin, Briefcase, Users, Upload, CheckCircle, AlertCircle, ArrowLeft } from 'lucide-react';
import FormInput from '../components/FormInput';

const DoctorSignup = () => {
  const [isLoading, setIsLoading] = useState(false);
  const [isSuccess, setIsSuccess] = useState(false);
  const [error, setError] = useState('');
  
  const [formData, setFormData] = useState({
    name: '', age: '', gender: 'Male', specialization: '', 
    registrationNumber: '', state: '', hospital: '', 
    experience: '', patientsTreated: ''
  });

  const [files, setFiles] = useState({ photo: null, certificate: null });

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
    setError('');
  };

  const handleFileChange = (e, type) => {
    const file = e.target.files[0];
    if (file) {
      setFiles({ ...files, [type]: file });
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    
    // Basic Validation
    if (!formData.specialization || !formData.state) {
      setError("Please select all required dropdown fields.");
      return;
    }
    if (!files.photo || !files.certificate) {
      setError("Please upload both your Photo and Medical Certificate.");
      return;
    }

    setIsLoading(true);
    try {
      // API call placeholder for: POST /api/doctor/register
      // const formDataToSend = new FormData();
      // append all text fields and files to formDataToSend...
      // await axios.post('/api/doctor/register', formDataToSend);
      
      // Simulating Network Request for File Uploads
      await new Promise(resolve => setTimeout(resolve, 2000));
      
      setIsSuccess(true); // Show success view
    } catch (err) {
      setError("Application submission failed. Please try again.");
    } finally {
      setIsLoading(false);
    }
  };

  // Common styles for select inputs to match our FormInput component
  const selectClassName = "w-full rounded-xl border border-slate-200 bg-white px-4 py-3 outline-none transition-all focus:border-healthBlue focus:ring-2 focus:ring-healthBlue/20 font-medium text-slate-700 appearance-none";

  return (
    <div className="min-h-screen bg-slate-50 py-12 px-4 sm:px-6 lg:px-8 flex items-center justify-center relative overflow-hidden font-sans">
      {/* Background Decor */}
      <div className="absolute top-0 left-0 w-full h-96 bg-darkBlue rounded-b-[4rem] md:rounded-b-[8rem] -z-0"></div>
      
      <div className="max-w-4xl w-full bg-white rounded-[2rem] shadow-2xl border border-slate-100 overflow-hidden relative z-10 mt-10">
        
        {isSuccess ? (
          // 🔹 SUCCESS STATE VIEW
          <div className="p-12 text-center flex flex-col items-center justify-center min-h-[500px]">
            <div className="w-24 h-24 bg-teal-50 rounded-full flex items-center justify-center mb-6 border-4 border-teal-100 shadow-inner">
              <CheckCircle size={48} className="text-healthTeal" />
            </div>
            <h2 className="text-3xl md:text-4xl font-extrabold text-darkBlue mb-4">Application Under Review</h2>
            <p className="text-lg text-slate-600 font-medium max-w-md mx-auto mb-8">
              Thank you for applying to join HealthSync. Our verification team will review your credentials and medical certificate within 24-48 hours. You will receive an email update shortly.
            </p>
            <Link to="/" className="inline-flex items-center gap-2 bg-slate-100 text-slate-700 px-6 py-3 rounded-xl font-bold hover:bg-slate-200 transition-colors">
              <ArrowLeft size={20}/> Back to Home
            </Link>
          </div>
        ) : (
          // 🔹 DOCTOR REGISTRATION FORM
          <>
            {/* Header Section */}
            <div className="p-8 md:p-10 text-center border-b border-slate-100 bg-slate-50/50">
              <div className="w-16 h-16 bg-white rounded-2xl flex items-center justify-center text-healthBlue mx-auto mb-4 shadow-sm border border-slate-200">
                <Stethoscope size={32} className="text-healthBlue" />
              </div>
              <h2 className="text-3xl font-extrabold text-darkBlue mb-2">Doctor Registration</h2>
              <p className="text-slate-500 font-medium">Join our network of elite medical professionals.</p>
            </div>

            {/* Form Container */}
            <div className="p-8 md:p-10">
              {error && (
                <div className="mb-8 p-4 bg-rose-50 border border-rose-200 text-rose-700 rounded-xl flex items-center gap-3 font-bold animate-pulse">
                  <AlertCircle size={24} /> {error}
                </div>
              )}

              <form onSubmit={handleSubmit}>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-x-8 gap-y-4">
                  
                  {/* Basic Info */}
                  <FormInput label="Full Name (with Title)" name="name" icon={User} placeholder="Dr. John Doe" value={formData.name} onChange={handleChange} required />
                  
                  <div className="flex gap-4">
                    <div className="w-1/3">
                      <FormInput label="Age" name="age" type="number" placeholder="Yrs" value={formData.age} onChange={handleChange} required />
                    </div>
                    <div className="w-2/3 flex flex-col gap-1.5 mb-4">
                      <label className="text-sm font-bold text-slate-700">Gender <span className="text-rose-500">*</span></label>
                      <div className="flex items-center gap-4 h-[46px] px-2">
                        {['Male', 'Female', 'Other'].map(g => (
                          <label key={g} className="flex items-center gap-2 cursor-pointer font-bold text-slate-600">
                            <input type="radio" name="gender" value={g} checked={formData.gender === g} onChange={handleChange} className="w-4 h-4 text-healthBlue focus:ring-healthBlue accent-healthBlue" />
                            {g}
                          </label>
                        ))}
                      </div>
                    </div>
                  </div>

                  {/* Professional Info */}
                  <div className="flex flex-col gap-1.5 mb-4 w-full">
                    <label className="text-sm font-bold text-slate-700">Specialization <span className="text-rose-500">*</span></label>
                    <select name="specialization" value={formData.specialization} onChange={handleChange} required className={selectClassName}>
                      <option value="" disabled>Select Specialty</option>
                      <option value="General Physician">General Physician</option>
                      <option value="Cardiologist">Cardiologist</option>
                      <option value="Dermatologist">Dermatologist</option>
                      <option value="Neurologist">Neurologist</option>
                      <option value="Pediatrician">Pediatrician</option>
                    </select>
                  </div>

                  <FormInput label="Registration Number" name="registrationNumber" icon={FileBadge} placeholder="Medical License No." value={formData.registrationNumber} onChange={handleChange} required />
                  
                  <div className="flex flex-col gap-1.5 mb-4 w-full">
                    <label className="text-sm font-bold text-slate-700">State Medical Council <span className="text-rose-500">*</span></label>
                    <select name="state" value={formData.state} onChange={handleChange} required className={selectClassName}>
                      <option value="" disabled>Select State Council</option>
                      <option value="Delhi Medical Council">Delhi Medical Council</option>
                      <option value="Maharashtra Medical Council">Maharashtra Medical Council</option>
                      <option value="Karnataka Medical Council">Karnataka Medical Council</option>
                      <option value="Tamil Nadu Medical Council">Tamil Nadu Medical Council</option>
                    </select>
                  </div>

                  <FormInput label="Current Hospital / Clinic" name="hospital" icon={Building} placeholder="e.g. Apollo Hospital" value={formData.hospital} onChange={handleChange} required />
                  
                  <div className="flex gap-4">
                    <div className="w-1/2">
                      <FormInput label="Experience" name="experience" type="number" icon={Briefcase} placeholder="Years" value={formData.experience} onChange={handleChange} required />
                    </div>
                    <div className="w-1/2">
                      <FormInput label="Patients Treated" name="patientsTreated" type="number" icon={Users} placeholder="Approx." value={formData.patientsTreated} onChange={handleChange} required />
                    </div>
                  </div>

                  {/* File Uploads (Full Width) */}
                  <div className="col-span-1 md:col-span-2 grid grid-cols-1 md:grid-cols-2 gap-8 mt-4 pt-6 border-t border-slate-100">
                    
                    {/* Photo Upload */}
                    <div className="flex flex-col gap-2">
                      <label className="text-sm font-bold text-slate-700">Profile Photo <span className="text-rose-500">*</span></label>
                      <label className={`flex flex-col items-center justify-center w-full h-32 border-2 border-dashed rounded-[1.5rem] cursor-pointer transition-all ${files.photo ? 'border-healthBlue bg-blue-50' : 'border-slate-300 bg-slate-50 hover:bg-slate-100 hover:border-healthBlue'}`}>
                        {files.photo ? (
                          <div className="text-center">
                            <CheckCircle className="mx-auto text-healthBlue mb-2" size={28}/>
                            <span className="text-sm font-bold text-healthBlue block truncate max-w-[200px]">{files.photo.name}</span>
                          </div>
                        ) : (
                          <div className="text-center px-4">
                            <Upload className="mx-auto text-slate-400 mb-2" size={28}/>
                            <span className="text-sm font-bold text-slate-500 block">Click to upload photo</span>
                            <span className="text-xs text-slate-400 font-medium">PNG, JPG up to 5MB</span>
                          </div>
                        )}
                        <input type="file" accept="image/*" className="hidden" onChange={(e) => handleFileChange(e, 'photo')} />
                      </label>
                    </div>

                    {/* Certificate Upload */}
                    <div className="flex flex-col gap-2">
                      <label className="text-sm font-bold text-slate-700">Medical Degree/Certificate <span className="text-rose-500">*</span></label>
                      <label className={`flex flex-col items-center justify-center w-full h-32 border-2 border-dashed rounded-[1.5rem] cursor-pointer transition-all ${files.certificate ? 'border-healthTeal bg-teal-50' : 'border-slate-300 bg-slate-50 hover:bg-slate-100 hover:border-healthTeal'}`}>
                        {files.certificate ? (
                          <div className="text-center">
                            <CheckCircle className="mx-auto text-healthTeal mb-2" size={28}/>
                            <span className="text-sm font-bold text-healthTeal block truncate max-w-[200px]">{files.certificate.name}</span>
                          </div>
                        ) : (
                          <div className="text-center px-4">
                            <Upload className="mx-auto text-slate-400 mb-2" size={28}/>
                            <span className="text-sm font-bold text-slate-500 block">Click to upload certificate</span>
                            <span className="text-xs text-slate-400 font-medium">PDF, DOCX up to 10MB</span>
                          </div>
                        )}
                        <input type="file" accept=".pdf,.doc,.docx,image/*" className="hidden" onChange={(e) => handleFileChange(e, 'certificate')} />
                      </label>
                    </div>

                  </div>
                </div>

                <div className="mt-10 text-center">
                  <button disabled={isLoading} type="submit" className="w-full md:w-auto md:min-w-[300px] mx-auto block bg-gradient-to-r from-healthBlue to-blue-500 text-white py-4 px-8 rounded-xl font-bold text-lg hover:shadow-button-3d hover:-translate-y-1 transition-all disabled:opacity-70 disabled:hover:translate-y-0 disabled:hover:shadow-none flex justify-center items-center gap-3">
                    {isLoading ? (
                      <><span className="animate-spin rounded-full h-6 w-6 border-b-2 border-white"></span> Submitting Application...</>
                    ) : (
                      'Submit Application'
                    )}
                  </button>
                </div>
              </form>
            </div>
          </>
        )}
      </div>
    </div>
  );
};

export default DoctorSignup;