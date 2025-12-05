// src/components/TechnicalSpecifications.tsx
import { type JSX } from "react";


export default function TechnicalSpecifications(): JSX.Element {
  return (
    <section className="max-w-[1512px] bg-[#f4f4f4] gap-20 py-20 px-[120px]">
      <div className="max-w-[1272px] gap-5 mx-auto px-6">
        {/* Top pill + heading */}
        <div className="text-center max-w-[1272px] gap-5 mx-auto">
          <div className="flex justify-center mb-4">
            <span className="inline-flex items-center 
                  w-[120px] h-7
                  px-3 py-[3px]
                  gap-1.5
                  rounded-xl
                  border border-[#FF8200]
                  font-normal font-avenir
                  text-[16px] text-[#004466]">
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

        {/* GRID – 3 columns, same dimensions/spacing as old code */}
        <div className="mt-12 grid gap-10 md:grid-cols-3 text-[14px] md:text-[15px] text-[#00111A]">
          {/* Column 1 – General + Available at + Certification */}
          <div className="space-y-8 max-w-[330px] flex flex-col md:pr-8">
            <SpecGroup title="General">
              <SpecItem label="Usage" value="Single-Use" />
              <SpecItem
                label="Trip Start Method"
                value="Button Press for 3 seconds"
              />
              <SpecItem
                label="Trip End Method"
                value="Button Press for 3 seconds"
              />
              <SpecItem
                label="Connection Interface"
                value="USB 2.0, A-Type"
              />
              <SpecItem label="Shelf Life" value="2 years" />
              <SpecItem label="Battery" value="CR2450 button cell" />
            </SpecGroup>

            <SpecGroup title="Available at">
              <SpecItem value="app.mindlabs.com" />
            </SpecGroup>

            <SpecGroup title="Certification">
              <SpecItem value="EN12830, CE, RoHS, Airlines" />
            </SpecGroup>
          </div>

          {/* Column 2 – Data Logging + Mechanical */}
          <div className="space-y-8 max-w-[330px] flex flex-col md:pr-8">
            <SpecGroup title="Data Logging">
              <SpecItem
                label="Data Logging Interval"
                value="10 min by default (min configurable 1 min)"
              />
              <SpecItem
                label="Data Storage Capacity"
                value="31,680 readings"
              />
              <SpecItem
                label="Recording Duration"
                value="220 days at default configuration"
              />
              <SpecItem
                label="Data Report"
                value="Auto generated after trip end upon USB plug-in"
              />
              <SpecItem
                label="Report Output Format"
                value="PDF and CSV file"
              />
            </SpecGroup>

            <SpecGroup title="Mechanical">
              <SpecItem
                label="Dimensions"
                value="94 L × 41.5 W × 10 D mm"
              />
              <SpecItem label="Weight" value="48 g" />
              <SpecItem label="Protection Class" value="IP64" />
            </SpecGroup>
          </div>

          {/* Column 3 – Sensor + Usage Information */}
          <div className="space-y-4 max-w-[330px] flex flex-col">
            <SpecGroup title="Sensor">
              <SpecItem label="Temperature Sensor" value="Digital" />
              <SpecItem label="Temperature Range" value="-30°C to 60°C" />
              <SpecItem
                label="Temperature Accuracy"
                value="±0.5°C (from -30°C to +60°C)"
              />
              <SpecItem label="Temperature Resolution" value="0.1°C" />
            </SpecGroup>

            <SpecGroup title="Usage Information">
              <SpecItem
                label="LED Indications"
                value="PRE-REC, DELAY, REC, Post recording"
              />
              <SpecItem
                label="Display Indications"
                value="Current temperature, PRE-REC, REC and END modes. Cross marks indicate temperature violations."
              />
              <SpecItem
                label="Pre-cooling Delay"
                value="30 min by default"
              />
              <SpecItem
                label="Alarm configuration"
                value="Low and High thresholds"
              />
            </SpecGroup>
          </div>
        </div>
      </div>
    </section>
  );
}

/* ---------- helpers (same hover + dimensions as your old version) ---------- */

type SpecGroupProps = {
  title: string;
  children: JSX.Element | JSX.Element[];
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

type SpecItemProps = {
  label?: string;
  value: string;
};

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
