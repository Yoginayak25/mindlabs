// src/components/mindlabs-go/technical.tsx
import { type JSX, type ReactNode } from "react";


export default function TechnicalSpecifications(): JSX.Element {
  return (
    <section className="max-w-[1512px] bg-[#f4f4f4] gap-20 py-20 px-[120px]">
      <div className="max-w-[1272px] gap-5 mx-auto px-6">
        {/* Top pill + heading */}
        <div className="text-center max-w-[1272px] gap-5 mx-auto">
          <div className="flex justify-center mb-4">
            <span
              className="
                inline-flex items-center 
                w-[120px] h-7
                px-3 py-[3px]
                gap-1.5
                rounded-xl
                border border-[#FF8200]
                font-normal font-avenir
                text-[16px] text-[#004466]
              "
            >
              <img
                // src={StarIcon}
                alt="star"
                className="w-4 h-4 object-contain"
              />
              Industries
            </span>
          </div>

          <h2 className="text-[44px] md:text-[36px] max-w-[1272px] font-dm font-bold text-[#004466] mb-2">
            Technical Specifications
          </h2>

          <p className="text-[18px] font-dm font-normal text-[#737373]">
            From pharmaceuticals to FMCG, Mindlabs helps organizations maintain
            quality and intelligent monitoring.
          </p>
        </div>

        {/* GRID – 3 columns, same dimensions/spacing as Lite specs */}
        <div className="mt-12 grid gap-10 md:grid-cols-3 text-[14px] md:text-[15px] text-[#00111A]">
          {/* Column 1 – Sensor + Connectivity */}
          <div className="space-y-8 max-w-[330px] flex flex-col md:pr-8">
            <SpecGroup title="Sensor">
              <SpecItemMultiLine
                label="Temperature"
                value={`Range: -30°C to 70°C\nAccuracy: ±0.5°C\nResolution: 0.1°C`}
              />
              <SpecItemMultiLine
                label="Humidity"
                value={`Range: 0% to 100% RH\nAccuracy: ±3%\nResolution: 1%`}
              />
              <SpecItem
                label="Light"
                value="Box tamper detection"
              />
              <SpecItem
                label="Shock"
                value="Mishandling detection (1m fall)"
              />
              <SpecItemMultiLine
                label="Probe (Optional)"
                value={`Range: -200°C to 200°C\nAccuracy: ±0.5°C\nResolution: 0.1°C`}
              />
              <SpecItem
                label="Location"
                value="Cellular WiFi Triangulation"
              />
            </SpecGroup>

            <SpecGroup title="Connectivity">
              <SpecItemMultiLine
                label="Cellular"
                value={`4G (CAT-1), 2G\n190+ countries`}
              />
              <SpecItem
                label="Wi-Fi"
                value="2.4 GHz"
              />
            </SpecGroup>
          </div>

          {/* Column 2 – Operational + Mechanical */}
          <div className="space-y-8 max-w-[330px] flex flex-col md:pr-8">
            <SpecGroup title="Operational">
              <SpecItem
                label="Activation"
                value="Start-button (3 sec press)"
              />
              <SpecItem
                label="Transmission Interval"
                value="30 mins to 24 hrs"
              />
              <SpecItem
                label="Logging Interval"
                value="5 mins to 4 hrs"
              />
              <SpecItemMultiLine
                label="Shadow Feature"
                value={`Logging Interval: 1 hr\nTransmission Interval: 24 hrs`}
              />
            </SpecGroup>

            <SpecGroup title="Mechanical">
              <SpecItem
                label="Dimensions"
                value="108 mm × 67 mm × 11 mm (L × W × D)"
              />
              <SpecItem
                label="Weight"
                value="90 g"
              />
              <SpecItem
                label="Protection Class"
                value="IP67"
              />
              <SpecItem
                label="Mounting"
                value="Cable Zip-Tie or Adhesive"
              />
            </SpecGroup>
          </div>

          {/* Column 3 – Battery + Platform + Certification */}
          <div className="space-y-4 max-w-[330px] flex flex-col">
            <SpecGroup title="Battery">
              <SpecItem
                label="Type"
                value="Li-ion, 3000 mAh, Rechargeable"
              />
              <SpecItemMultiLine
                label="Runtime"
                value={`60 days (1 hr transmission)\n200+ days (4 hrs transmission)`}
              />
              <SpecItem
                label="Charging"
                value="USB-C 5V"
              />
            </SpecGroup>

            <SpecGroup title="Mindlabs Platform">
              <SpecItem
                label="Available on"
                value="Web, Android, iOS"
              />
              <SpecItemMultiLine
                label="Alerts"
                value={`App push notifications\nEmails\nSMS`}
              />
              <SpecItemMultiLine
                label="Features"
                value={`Intuitive dashboards\nPDF & CSV reports\nAudit logs\nAccess management\nWarnings & violation notifications`}
              />
            </SpecGroup>

            <SpecGroup title="Certification">
              <SpecItemMultiLine
                value={`EN12830\nCFR21\nCE\nRoHS\nAirline approvals`}
              />
            </SpecGroup>
          </div>
        </div>
      </div>
    </section>
  );
}

/* ---------- helpers (copied style from Mindlabs Lite specs) ---------- */

type SpecGroupProps = {
  title: string;
  children: ReactNode;
};

type SpecItemProps = {
  label?: string;
  value: string;
};

function SpecGroup({ title, children }: SpecGroupProps): JSX.Element {
  return (
    <div className="group relative max-w-[370px]">
      {/* gradient border appears on hover */}
      <div
        className="
          absolute inset-0 rounded-2xl opacity-0
          group-hover:opacity-100
          transition-opacity duration-200
          pointer-events-none
          bg-linear-to-b from-[#FF8200] to-[#FFFFFF]
        "
      />

      {/* white card */}
      <div
        className="
          relative rounded-2xl mx-px my-px
          group-hover:bg-linear-to-b group-hover:from-[#F4F4F4] group-hover:to-white
          group-hover:shadow-[0_8px_24px_rgba(15,26,38,0.12)]
          px-4 py-4
        "
      >
        <h3 className="text-[18px] font-bold font-avenir pr-2.5 pb-px pl-2.5 pt-2.5 text-[#FF8200] mb-2 border-b border-[#006493]">
          {title}
        </h3>

        <div className="space-y-4 mt-2">{children}</div>
      </div>
    </div>
  );
}

function SpecItem({ label, value }: SpecItemProps): JSX.Element {
  return (
    <div className="group max-w-[330px] cursor-default">
      {label && (
        <p
          className="
            font-bold font-avenir max-w-[330px] p-[5px] text-[20px] text-[#00111A] leading-[120%]
            group-hover:bg-[#EBEBEB] group-hover:rounded-md transition-all
          "
        >
          {label}
        </p>
      )}

      <p className="text-[#00111A] font-dm font-normal p-[5px] max-w-[330px] text-[18px] leading-[120%]">
        {value}
      </p>
    </div>
  );
}

function SpecItemMultiLine({ label, value }: SpecItemProps): JSX.Element {
  const lines = value.split("\n");

  return (
    <div className="group max-w-[330px] cursor-default">
      {label && (
        <p
          className="
            font-bold font-avenir max-w-[330px] text-[20px] p-[5px] text-[#00111A] leading-[120%]
            group-hover:bg-[#EBEBEB] group-hover:rounded-md transition-all
          "
        >
          {label}
        </p>
      )}

      {lines.map((line, index) => (
        <p
          key={index}
          className="
            text-[#00111A] font-dm font-normal p-[5px] max-w-[330px] text-[18px] leading-[120%]
          "
        >
          {line}
        </p>
      ))}
    </div>
  );
}
