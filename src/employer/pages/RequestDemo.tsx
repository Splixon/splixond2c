import React, { useState, Fragment } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import * as z from "zod";
import Header from "@/components/Header";
import PhoneInput from "react-phone-input-2";
import "react-phone-input-2/lib/style.css";
import { Listbox, Transition } from "@headlessui/react";
import { Check, ChevronDown, CheckCircle2, Sparkles } from "lucide-react";
import { toast } from "sonner";
import { api } from "@/lib/api";

const roles = [
  "CEO / Founder",
  "HR Manager",
  "Recruiter",
  "Hiring Manager",
  "Others",
];

// Form validation schema
const formSchema = z.object({
  fullName: z.string().min(2, "Name must be at least 2 characters").max(100, "Name is too long"),
  email: z.string().email("Please enter a valid work email"),
  phone: z.string().min(10, "Please enter a valid phone number"),
  companyName: z.string().min(2, "Company name must be at least 2 characters").max(100, "Company name is too long"),
  role: z.string().min(1, "Please select your role"),
  otherRole: z.string().optional(),
});

type FormData = z.infer<typeof formSchema>;

const RequestDemo = () => {
  const [phone, setPhone] = useState("");
  const [role, setRole] = useState("");
  const [isSubmitted, setIsSubmitted] = useState(false);
  const [isSubmitting, setIsSubmitting] = useState(false);

  const {
    register,
    handleSubmit,
    formState: { errors },
    setValue,
    watch,
  } = useForm<FormData>({
    resolver: zodResolver(formSchema),
    defaultValues: {
      fullName: "",
      email: "",
      phone: "",
      companyName: "",
      role: "",
      otherRole: "",
    },
  });

  const watchedRole = watch("role");

  // Handle form submission
  const onSubmit = async (data: FormData) => {
    setIsSubmitting(true);

    try {
      await api.post('/consultations', {
        full_name: data.fullName,
        email: data.email,
        phone: data.phone,
        company_name: data.companyName,
        role: data.role,
        other_role: data.otherRole
      });

      // Show success toast
      toast.success("Consultation booked successfully!", {
        description: "We'll connect with you soon.",
      });

      // Set submitted state to show success message
      setIsSubmitted(true);
    } catch (error: any) {
      console.error("Error submitting form:", error);
      toast.error("Something went wrong", {
        description: error.message || "Please try again or contact us directly.",
      });
    } finally {
      setIsSubmitting(false);
    }
  };

  // Update role when changed
  const handleRoleChange = (newRole: string) => {
    setRole(newRole);
    setValue("role", newRole, { shouldValidate: true });
    if (newRole !== "Others") {
      setValue("otherRole", "");
    }
  };

  // Update phone when changed
  const handlePhoneChange = (value: string) => {
    setPhone(value);
    setValue("phone", value, { shouldValidate: true });
  };

  // Success message component
  if (isSubmitted) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-green-50 to-white flex flex-col">
        <Header />
        <main className="flex-grow flex items-center justify-center px-4 pt-28 pb-16">
          <div className="w-full max-w-lg bg-white rounded-2xl shadow-lg p-8 border border-green-200 relative">
            <div className="text-center">
              <div className="flex justify-center mb-6">
                <div className="relative">
                  <CheckCircle2 className="w-20 h-20 text-green-500 animate-pulse" />
                  <Sparkles className="w-8 h-8 text-yellow-400 absolute -top-2 -right-2 animate-bounce" />
                </div>
              </div>
              <h1 className="text-3xl font-bold text-green-800 mb-4">
                Thank You So Much! <br /> For booking consultation with us. 🎉
              </h1>
              <div className="bg-green-50 border border-green-200 rounded-lg p-6 mb-6">
                <p className="text-gray-700 leading-relaxed">
                  We will connect with you and discuss how <span className="font-semibold text-green-700">Splixon</span> can help you in streamlining your Hiring process.
                </p>
              </div>
              <button
                onClick={() => window.location.href = "/"}
                className="mt-8 px-6 py-3 bg-green-500 hover:bg-green-600 text-white font-semibold rounded-lg transition"
              >
                Back to Home
              </button>
            </div>
          </div>
        </main>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-green-50 to-white flex flex-col">
      {/* Header */}
      <Header />

      {/* Main Form Section */}
      <main className="flex-grow flex items-center justify-center px-4 pt-28 pb-16">
        <div className="w-full max-w-lg bg-white rounded-2xl shadow-lg p-8 border border-gray-200 relative">
          {/* Heading */}
          <div className="text-center mb-8">
            <h1 className="text-2xl font-bold text-green-800">
              ✨ Take Splixon's Free Pilot
            </h1>
            <p className="text-gray-500 mt-2">
              If you don't want to miss out on the benefits that our AI-powered hiring can provide, we are ready to talk!
            </p>
          </div>

          {/* Form */}
          <form onSubmit={handleSubmit(onSubmit)} className="space-y-5">
            {/* Name */}
            <div>
              <input
                type="text"
                placeholder="Full Name"
                {...register("fullName")}
                className={`w-full px-4 py-3 border rounded-lg focus:ring-2 focus:ring-green-500 focus:outline-none ${errors.fullName ? "border-red-500" : "border-gray-300"
                  }`}
              />
              {errors.fullName && (
                <p className="text-red-500 text-sm mt-1">{errors.fullName.message}</p>
              )}
            </div>

            {/* Work Email */}
            <div>
              <input
                type="email"
                placeholder="Work Email"
                {...register("email")}
                className={`w-full px-4 py-3 border rounded-lg focus:ring-2 focus:ring-green-500 focus:outline-none ${errors.email ? "border-red-500" : "border-gray-300"
                  }`}
              />
              {errors.email && (
                <p className="text-red-500 text-sm mt-1">{errors.email.message}</p>
              )}
            </div>

            {/* Phone Number */}
            <div>
              <PhoneInput
                country={"in"}
                value={phone}
                onChange={handlePhoneChange}
                inputClass={`!w-full !py-3 !pl-14 !pr-4 !text-base !rounded-lg !border focus:!ring-2 focus:!ring-green-500 focus:!outline-none ${errors.phone ? "!border-red-500" : "!border-gray-300"
                  }`}
                buttonClass="!rounded-l-lg !border !border-gray-300"
                dropdownClass="!text-base"
                containerClass="!w-full"
              />
              {errors.phone && (
                <p className="text-red-500 text-sm mt-1">{errors.phone.message}</p>
              )}
            </div>

            {/* Company Name */}
            <div>
              <input
                type="text"
                placeholder="Company Name"
                {...register("companyName")}
                className={`w-full px-4 py-3 border rounded-lg focus:ring-2 focus:ring-green-500 focus:outline-none ${errors.companyName ? "border-red-500" : "border-gray-300"
                  }`}
              />
              {errors.companyName && (
                <p className="text-red-500 text-sm mt-1">{errors.companyName.message}</p>
              )}
            </div>

            {/* Your Role */}
            <div className="relative">
              <Listbox value={role} onChange={handleRoleChange}>
                <div className="relative mt-1">
                  <Listbox.Button className={`relative w-full cursor-pointer rounded-lg border bg-white py-3 pl-4 pr-10 text-left shadow-sm focus:outline-none focus:ring-2 focus:ring-green-500 hover:border-green-400 transition ${errors.role ? "border-red-500" : "border-gray-300"
                    }`}>
                    <span className="block truncate text-gray-700">
                      {role || "Select your role"}
                    </span>
                    <span className="pointer-events-none absolute inset-y-0 right-0 flex items-center pr-3 text-green-600">
                      <ChevronDown className="w-5 h-5" />
                    </span>
                  </Listbox.Button>

                  {/* Dropdown Options */}
                  <Transition
                    as={Fragment}
                    enter="transition ease-out duration-100"
                    enterFrom="opacity-0 -translate-y-1"
                    enterTo="opacity-100 translate-y-0"
                    leave="transition ease-in duration-75"
                    leaveFrom="opacity-100 translate-y-0"
                    leaveTo="opacity-0 -translate-y-1"
                  >
                    <Listbox.Options
                      className="absolute bottom-full mb-2 w-full rounded-xl bg-white shadow-xl ring-1 ring-black/5 focus:outline-none z-[9999] max-h-56 overflow-y-auto"
                    >
                      {roles.map((r) => (
                        <Listbox.Option
                          key={r}
                          value={r}
                          className={({ active }) =>
                            `cursor-pointer select-none py-2 px-4 text-gray-700 ${active ? "bg-green-100 text-green-700" : ""
                            }`
                          }
                        >
                          {({ selected }) => (
                            <div className="flex justify-between items-center">
                              <span
                                className={`block truncate ${selected ? "font-medium" : "font-normal"
                                  }`}
                              >
                                {r}
                              </span>
                              {selected && (
                                <span className="text-green-600">
                                  <Check className="w-5 h-5" />
                                </span>
                              )}
                            </div>
                          )}
                        </Listbox.Option>
                      ))}
                    </Listbox.Options>
                  </Transition>
                </div>
              </Listbox>

              {/* Conditional Text Input for "Others" */}
              {role === "Others" && (
                <div className="mt-3">
                  <input
                    type="text"
                    {...register("otherRole")}
                    placeholder="Please specify your role"
                    className={`w-full px-4 py-3 border rounded-lg focus:ring-2 focus:ring-green-500 focus:outline-none ${errors.otherRole ? "border-red-500" : "border-gray-300"
                      }`}
                  />
                  {errors.otherRole && (
                    <p className="text-red-500 text-sm mt-1">{errors.otherRole.message}</p>
                  )}
                </div>
              )}
              {errors.role && (
                <p className="text-red-500 text-sm mt-1">{errors.role.message}</p>
              )}
            </div>

            {/* Submit Button */}
            <button
              type="submit"
              disabled={isSubmitting}
              className="w-full bg-green-500 hover:bg-green-600 disabled:bg-gray-400 disabled:cursor-not-allowed text-white font-semibold py-3 rounded-lg transition flex items-center justify-center gap-2"
            >
              {isSubmitting ? (
                <>
                  <div className="w-5 h-5 border-2 border-white border-t-transparent rounded-full animate-spin"></div>
                  <span>Booking...</span>
                </>
              ) : (
                "Book A Consultation"
              )}
            </button>
          </form>
        </div>
      </main>
    </div>
  );
};

export default RequestDemo;