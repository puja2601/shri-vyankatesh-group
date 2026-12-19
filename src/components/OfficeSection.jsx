import React from "react";
import { MapPin, PhoneCall, ExternalLink, Mail } from "lucide-react";
import { officesData } from "../data/groupData";
import { useOutletContext } from "react-router-dom";

const OfficeSection = (props) => {
  const outlet = useOutletContext();
  const lang = props.lang !== undefined ? props.lang : outlet?.lang;
  const currentLang = lang ? "en" : "mr";

  return (
    <section
      id="contact"
      className="py-14 px-4 sm:px-6 bg-white border-t border-slate-200"
    >
      <div className="max-w-6xl mx-auto">
        <div className="text-center max-w-2xl mx-auto mb-10">
          <span className="text-xl font-extrabold uppercase tracking-wider text-amber-600">
            {lang ? "OUR LOCATIONS" : "आमची कार्यालये आणि संपर्क"}
          </span>
          <h2 className="text-2xl sm:text-4xl font-extrabold text-[#00296b] mt-1">
            {lang ? "Visit Our Offices" : "आमच्या शाखांना भेट द्या"}
          </h2>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {officesData.map((office) => (
            <div
              key={office.id}
              className="bg-slate-50 rounded-2xl p-6 border border-slate-200 hover:border-amber-400 shadow-sm flex flex-col justify-between"
            >
              <div>
                <h3 className="text-lg sm:text-xl font-extrabold text-[#00296b] mb-3">
                  {office.company[currentLang]}
                </h3>

                {/* प्रत्येक पत्त्याच्या ओळीसमोर वेगळा MapPin आयकॉन */}
                <div className="space-y-3 mb-4">
                  {office.address[currentLang]
                    .split("\n")
                    .map((line, index) => (
                      <div
                        key={index}
                        className="flex items-start gap-2.5 text-sm text-slate-700"
                      >
                        <MapPin
                          size={18}
                          className="text-amber-600 shrink-0 mt-0.5"
                        />
                        <span className="leading-relaxed">{line}</span>
                      </div>
                    ))}

                  {/* ईमेल आयडी */}
                  <div className="flex items-center gap-2.5 text-sm text-slate-700 pt-1">
                    <Mail size={18} className="text-amber-600 shrink-0" />
                    <a
                      href="mailto:sales@shrivenkateshind.com"
                      className="font-semibold text-[#00296b] hover:text-amber-600 hover:underline transition"
                    >
                      sales@shrivenkateshind.com
                    </a>
                  </div>
                </div>
              </div>

              <div className="pt-4 border-t border-slate-200 flex flex-wrap items-center justify-between gap-3">
                <div className="flex flex-wrap gap-2">
                  {office.phones.map((phone, idx) => (
                    <a
                      key={idx}
                      href={`tel:+91${phone}`}
                      className="bg-[#00296b] hover:bg-amber-500 text-white hover:text-[#00296b] text-xs font-bold px-3.5 py-2 rounded-xl flex items-center gap-1.5 transition"
                    >
                      <PhoneCall size={14} />
                      <span>{phone}</span>
                    </a>
                  ))}
                </div>

                <a
                  href={`https://www.google.com/maps/search/?api=1&query=${office.mapQuery}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-xs font-extrabold text-amber-700 hover:text-[#00296b] flex items-center gap-1"
                >
                  <span>{lang ? "Open Map" : "नकाशा पहा"}</span>
                  <ExternalLink size={14} />
                </a>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default OfficeSection;
