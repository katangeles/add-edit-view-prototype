"use client";

import { useCallback, useEffect, useState } from "react";
import {
  CollapsibleFlightSection,
  StaggerItem,
} from "@/components/CollapsibleFlightSection";
import { DiscardEditsModal } from "@/components/DiscardEditsModal";
import {
  MoreDetails,
  type MoreDetailsCategory,
} from "@/components/MoreDetails";
import { MainNav, PageContentHeader } from "@/components/PageHeader";
import { FormField, TextAreaField } from "@/components/ui/FormField";
import { MORE_DETAILS } from "@/lib/motion";

const MORE_DETAILS_CATEGORIES: MoreDetailsCategory[] = [
  "passengers",
  "airline",
  "booking",
  "travelAgency",
];

const EMPTY_DELAYS: Record<MoreDetailsCategory, number> = {
  passengers: 0,
  airline: 0,
  booking: 0,
  travelAgency: 0,
};

function ManuallyEditFlightContent({ onFieldChange }: { onFieldChange: () => void }) {
  return (
    <>
      <StaggerItem>
        <div className="flex flex-col gap-6">
          <p className="text-base font-semibold leading-[22px] text-black">Departure</p>
          <FormField label="Airport" placeholder="Enter Airport" onChange={onFieldChange} className="max-w-[467px]" />
          <div className="flex flex-wrap gap-8">
            <FormField label="Departure Time" placeholder="hh:mm am/pm" onChange={onFieldChange} className="w-[218px]" />
            <FormField label="Timezone" placeholder="Automatic Timezone" onChange={onFieldChange} className="w-[218px]" />
          </div>
          <div className="flex flex-wrap gap-8">
            <FormField label="Terminal" placeholder="Enter Terminal" onChange={onFieldChange} className="w-[218px]" />
            <FormField label="Gate" placeholder="Enter Gate" onChange={onFieldChange} className="w-[218px]" />
          </div>
        </div>
      </StaggerItem>

      <StaggerItem>
        <div className="flex flex-col gap-6">
          <p className="text-base font-semibold leading-[22px] text-black">Arrival</p>
          <FormField label="Airport" placeholder="Enter Airport" onChange={onFieldChange} className="max-w-[467px]" />
          <div className="flex flex-wrap gap-8">
            <FormField label="Arrival Date" placeholder="mm/dd/yyyy" onChange={onFieldChange} className="w-[218px]" />
            <FormField label="Arrival Time" placeholder="hh:mm am/pm" onChange={onFieldChange} className="w-[218px]" />
            <FormField label="Timezone" placeholder="Automatic Timezone" onChange={onFieldChange} className="w-[218px]" />
          </div>
          <div className="flex flex-wrap gap-8">
            <FormField label="Terminal" placeholder="Enter Terminal" onChange={onFieldChange} className="w-[218px]" />
            <FormField label="Gate" placeholder="Enter Gate" onChange={onFieldChange} className="w-[218px]" />
          </div>
        </div>
      </StaggerItem>

      <StaggerItem>
        <div className="flex flex-col gap-6">
          <div className="flex flex-col gap-2">
            <p className="text-base font-semibold leading-[22px] text-black">
              Operating Airline Info (Optional)
            </p>
            <p className="text-sm leading-[21px] text-tripit-grey">
              An operating carrier is the airline that physically operates a flight,
              even when a ticket is sold by a different airline through an interline
              or codeshare agreement.
            </p>
          </div>
          <FormField label="Operating Airline" placeholder="Enter Operating Airline" onChange={onFieldChange} />
          <FormField
            label="Operating Airline Flight Number"
            placeholder="Enter Operating Airline Flight Number"
            onChange={onFieldChange}
          />
        </div>
      </StaggerItem>
    </>
  );
}

function AircraftServiceContent({ onFieldChange }: { onFieldChange: () => void }) {
  return (
    <StaggerItem>
      <div className="flex flex-col gap-6">
        <p className="text-base font-semibold leading-[22px] text-black">
          Aircraft and Service Info
        </p>
        <div className="flex flex-wrap gap-6">
          <FormField label="Aircraft" placeholder="Enter Aircraft" onChange={onFieldChange} className="min-w-[280px] flex-1" />
          <FormField label="Fare Class" placeholder="Enter Fare Class" onChange={onFieldChange} className="w-[218px]" />
        </div>
        <FormField label="Meal" placeholder="Enter Meal" onChange={onFieldChange} className="max-w-[474px]" />
        <FormField label="Entertainment" placeholder="Enter Entertainment" onChange={onFieldChange} className="max-w-[474px]" />
        <div className="flex flex-wrap gap-8">
          <FormField label="Stops" placeholder="Enter Stops" onChange={onFieldChange} className="w-[218px]" />
          <FormField label="Distance" placeholder="Enter Distance" onChange={onFieldChange} className="w-[218px]" />
          <FormField label="On Time %" placeholder="Enter On Time %" onChange={onFieldChange} className="w-[218px]" />
        </div>
      </div>
    </StaggerItem>
  );
}

export function AddFlightPage() {
  const [manualEditOpen, setManualEditOpen] = useState(false);
  const [aircraftOpen, setAircraftOpen] = useState(false);
  const [openSections, setOpenSections] = useState<
    Record<MoreDetailsCategory, boolean>
  >({
    passengers: false,
    airline: false,
    booking: false,
    travelAgency: false,
  });
  const [cascadeDelays, setCascadeDelays] =
    useState<Record<MoreDetailsCategory, number>>(EMPTY_DELAYS);
  const [hasUnsavedChanges, setHasUnsavedChanges] = useState(false);
  const [showDiscardModal, setShowDiscardModal] = useState(false);
  const [pendingNavigation, setPendingNavigation] = useState<
    (() => void) | null
  >(null);

  const allExpanded = MORE_DETAILS_CATEGORIES.every((cat) => openSections[cat]);

  const markDirty = useCallback(() => {
    setHasUnsavedChanges(true);
  }, []);

  const attemptLeave = useCallback(
    (action: () => void) => {
      if (hasUnsavedChanges) {
        setPendingNavigation(() => action);
        setShowDiscardModal(true);
      } else {
        action();
      }
    },
    [hasUnsavedChanges],
  );

  const handleReturnToEdit = () => {
    setShowDiscardModal(false);
    setPendingNavigation(null);
  };

  const handleDiscard = () => {
    setShowDiscardModal(false);
    setHasUnsavedChanges(false);
    pendingNavigation?.();
    setPendingNavigation(null);
  };

  const handleToggleSection = (id: MoreDetailsCategory) => {
    setCascadeDelays(EMPTY_DELAYS);
    setOpenSections((prev) => ({ ...prev, [id]: !prev[id] }));
  };

  const handleToggleAll = () => {
    const willExpand = !allExpanded;
    const delays = MORE_DETAILS_CATEGORIES.reduce(
      (acc, cat, index) => {
        acc[cat] = index * MORE_DETAILS.cascadeOffset;
        return acc;
      },
      {} as Record<MoreDetailsCategory, number>,
    );
    setCascadeDelays(delays);
    setOpenSections({
      passengers: willExpand,
      airline: willExpand,
      booking: willExpand,
      travelAgency: willExpand,
    });
  };

  useEffect(() => {
    const handleBeforeUnload = (event: BeforeUnloadEvent) => {
      if (hasUnsavedChanges) {
        event.preventDefault();
        event.returnValue = "";
      }
    };

    window.addEventListener("beforeunload", handleBeforeUnload);
    return () => window.removeEventListener("beforeunload", handleBeforeUnload);
  }, [hasUnsavedChanges]);

  const handleCancel = () =>
    attemptLeave(() => {
      window.history.back();
    });

  return (
    <div className="min-h-full bg-white">
      <MainNav />

      <div className="px-36 pb-24">
        <div className="w-full max-w-[716px]">
          <PageContentHeader onCancel={handleCancel} />

          <main className="mt-4 w-full">
          <div className="flex flex-col gap-10">
            {/* Reservation Info */}
            <div className="flex flex-col gap-4">
              <div className="grid grid-cols-2 gap-6">
                <FormField
                  label="Confirmation"
                  placeholder="Enter Confirmation"
                  onChange={markDirty}
                />
                <FormField
                  label="Total Cost"
                  placeholder="Enter Total Cost"
                  onChange={markDirty}
                />
              </div>
              <label className="flex cursor-pointer items-start gap-4">
                <input
                  type="checkbox"
                  defaultChecked
                  className="mt-1 size-4 accent-tripit-blue"
                  onChange={markDirty}
                />
                <span className="flex flex-col">
                  <span className="text-base leading-6 text-black">
                    Has this plan been booked?
                  </span>
                  <span className="text-sm leading-[21px] text-tripit-grey">
                    If not, try booking with{" "}
                    <span className="text-tripit-blue">SAP Concur</span>
                  </span>
                </span>
              </label>
            </div>

            <hr className="border-tripit-border" />

            {/* Flight 1 */}
            <div className="flex flex-col gap-6">
              <h2 className="text-lg font-semibold leading-6 text-black">
                Flight 1
              </h2>
              <div className="grid grid-cols-[218px_1fr] gap-6">
                <FormField
                  label="Departure Date"
                  placeholder="Enter Date"
                  onChange={markDirty}
                />
                <FormField
                  label="Airline"
                  placeholder="Enter Airline"
                  required
                  onChange={markDirty}
                />
              </div>
              <div className="grid max-w-[467px] grid-cols-2 gap-8">
                <FormField
                  label="Flight Number"
                  placeholder="Enter Flight Number"
                  onChange={markDirty}
                />
                <FormField
                  label="Seats"
                  placeholder="Enter Seats"
                  onChange={markDirty}
                />
              </div>

              <CollapsibleFlightSection
                label="Manually Edit Flight"
                isOpen={manualEditOpen}
                onToggle={() => setManualEditOpen((prev) => !prev)}
              >
                <ManuallyEditFlightContent onFieldChange={markDirty} />
              </CollapsibleFlightSection>

              <CollapsibleFlightSection
                label="Aircraft and Service Info"
                isOpen={aircraftOpen}
                onToggle={() => setAircraftOpen((prev) => !prev)}
              >
                <AircraftServiceContent onFieldChange={markDirty} />
              </CollapsibleFlightSection>

              <button
                type="button"
                className="flex items-center gap-2 self-start py-1.5 pr-3 text-base font-semibold text-tripit-blue"
              >
                <span className="flex size-6 items-center justify-center rounded-full border border-tripit-blue text-tripit-blue">
                  +
                </span>
                Add a Flight
              </button>
            </div>

            <hr className="border-tripit-border" />

            <TextAreaField
              label="Notes"
              placeholder="Enter Note e.g. Don't forget your charger!"
              onChange={markDirty}
            />

            <MoreDetails
              openSections={openSections}
              onToggleSection={handleToggleSection}
              onToggleAll={handleToggleAll}
              allExpanded={allExpanded}
              cascadeDelays={cascadeDelays}
              onFieldChange={markDirty}
            />

            <div className="flex items-center gap-8 pt-6">
              <button
                type="button"
                onClick={handleCancel}
                className="py-3.5 text-base font-semibold leading-[22px] text-tripit-blue"
              >
                Cancel
              </button>
              <button
                type="button"
                className="rounded bg-tripit-blue px-6 py-3 text-base font-semibold leading-[22px] text-white"
              >
                Save
              </button>
            </div>
          </div>
        </main>
        </div>
      </div>

      <DiscardEditsModal
        isOpen={showDiscardModal}
        onReturn={handleReturnToEdit}
        onDiscard={handleDiscard}
      />
    </div>
  );
}
