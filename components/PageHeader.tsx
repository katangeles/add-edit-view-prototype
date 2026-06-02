"use client";

function NavChevron() {
  return (
    <svg width="16" height="16" viewBox="0 0 16 16" fill="none" aria-hidden className="shrink-0 text-tripit-blue">
      <path
        d="M4 6L8 10L12 6"
        stroke="currentColor"
        strokeWidth="1.5"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}

function BackIcon() {
  return (
    <svg width="24" height="24" viewBox="0 0 24 24" fill="none" aria-hidden className="shrink-0 text-tripit-blue">
      <path
        d="M14 6L8 12L14 18"
        stroke="currentColor"
        strokeWidth="1.5"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}

function MessagesIcon() {
  return (
    <svg width="24" height="24" viewBox="0 0 24 24" fill="none" aria-hidden className="text-tripit-blue">
      <path
        d="M4 5.5C4 4.67 4.67 4 5.5 4H18.5C19.33 4 20 4.67 20 5.5V14.5C20 15.33 19.33 16 18.5 16H8L4 19V5.5Z"
        stroke="currentColor"
        strokeWidth="1.5"
        strokeLinejoin="round"
      />
      <circle cx="8.5" cy="10" r="0.75" fill="currentColor" />
      <circle cx="12" cy="10" r="0.75" fill="currentColor" />
      <circle cx="15.5" cy="10" r="0.75" fill="currentColor" />
    </svg>
  );
}

function ProfileIcon() {
  return (
    <svg width="24" height="24" viewBox="0 0 24 24" fill="none" aria-hidden className="text-tripit-blue">
      <circle cx="12" cy="12" r="9" stroke="currentColor" strokeWidth="1.5" />
      <circle cx="12" cy="10" r="3" stroke="currentColor" strokeWidth="1.5" />
      <path
        d="M6.5 18.5C7.5 16 9.5 15 12 15C14.5 15 16.5 16 17.5 18.5"
        stroke="currentColor"
        strokeWidth="1.5"
        strokeLinecap="round"
      />
    </svg>
  );
}

function GlobeIcon() {
  return (
    <svg width="24" height="24" viewBox="0 0 24 24" fill="none" aria-hidden className="text-tripit-blue">
      <circle cx="12" cy="12" r="9" stroke="currentColor" strokeWidth="1.5" />
      <path d="M3 12H21" stroke="currentColor" strokeWidth="1.5" />
      <path
        d="M12 3C14.5 6 15.5 9 15.5 12C15.5 15 14.5 18 12 21C9.5 18 8.5 15 8.5 12C8.5 9 9.5 6 12 3Z"
        stroke="currentColor"
        strokeWidth="1.5"
      />
    </svg>
  );
}

export function MainNav() {
  return (
    <header className="w-full px-36">
      <div className="relative flex h-20 w-full items-center">
        <img
          src="/tripit-logo.svg"
          alt="TripIt"
          width={100}
          height={48}
          className="h-12 w-[100px]"
        />

        <div className="ml-auto flex items-center gap-4">
          <nav className="flex items-center">
            <div className="relative flex h-16 w-[104px] items-center justify-center">
              <span className="text-base font-semibold leading-[22px] text-black">
                Trips
              </span>
              <span className="absolute bottom-0 left-4 right-4 h-1 bg-tripit-blue" />
            </div>
            <div className="flex h-16 w-[104px] items-center justify-center">
              <button
                type="button"
                className="flex items-center gap-1 text-base font-semibold leading-[22px] text-black"
              >
                Support
                <NavChevron />
              </button>
            </div>
          </nav>

          <button type="button" className="flex items-center gap-0.5 pt-2">
            <MessagesIcon />
            <NavChevron />
          </button>

          <button
            type="button"
            className="flex items-center gap-2 rounded border-2 border-tripit-blue px-4 py-3"
          >
            <ProfileIcon />
            <NavChevron />
          </button>

          <button
            type="button"
            className="relative flex h-12 w-[100px] items-center rounded border-2 border-tripit-blue pl-3.5 pr-8"
          >
            <GlobeIcon />
            <span className="ml-1 text-base font-semibold leading-[22px] text-tripit-blue">
              EN
            </span>
            <span className="absolute right-3.5 top-1/2 -translate-y-1/2">
              <NavChevron />
            </span>
          </button>

          <div className="flex items-center gap-2 pb-3 pt-5">
            <span className="text-sm font-semibold leading-[18px] text-tripit-blue">
              New website
            </span>
            <div
              className="relative h-4 w-7 rounded-full bg-tripit-blue"
              aria-hidden
            >
              <div className="absolute right-0.5 top-0.5 size-3 rounded-full bg-white" />
            </div>
          </div>
        </div>
      </div>
    </header>
  );
}

interface PageContentHeaderProps {
  onCancel: () => void;
}

export function PageContentHeader({ onCancel }: PageContentHeaderProps) {
  return (
    <div className="flex flex-col gap-4">
      <button
        type="button"
        onClick={onCancel}
        className="flex items-center gap-2 self-start py-1.5 pr-3 text-base font-semibold leading-[22px] text-tripit-blue"
      >
        <BackIcon />
        Back
      </button>

      <div className="flex w-full items-end gap-8">
        <h1 className="flex-1 text-2xl font-semibold leading-8 text-black">
          Add Flight
        </h1>
        <div className="flex shrink-0 items-center gap-8 pt-6">
          <button
            type="button"
            onClick={onCancel}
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
    </div>
  );
}
