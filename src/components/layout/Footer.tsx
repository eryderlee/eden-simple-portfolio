import CurrentYear from '@/components/ui/CurrentYear';

export default function Footer() {
  return (
    <footer className="border-t border-[#e63946]/15 pt-6 pb-4 px-8 bg-[#111111]">
      <p className="text-center font-sans text-[0.65rem] tracking-[0.22em] uppercase text-[#f0f0f0]/18">
        &copy; <CurrentYear /> Eden Ryder Lee
      </p>
    </footer>
  );
}
