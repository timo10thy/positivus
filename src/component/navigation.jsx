import Button from "./buttons";
import NavLinks from "./navLinks";

const Navigation = () => {
  return (
    <div className="flex items-center justify-between px-10 py-5 bg-white border-b border-gray-200">
      <div className="flex gap-2 items-center">
        <img src="/Icon.png" alt="icon" className="w-8 h-8" />
        <span className="text-xl font-semibold text-black">Positivus</span>
      </div>

      <NavLinks color="dark" />
      
      <Button text="Request a quote" color="white"/>
    </div>
  );
};
export default Navigation;