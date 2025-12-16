import { CiLocationOn } from "react-icons/ci";
const Header = () => {
  return (
    <header className="p-2 bg-[#1d266c] flex justify-between">
      <CiLocationOn color="white" />
      <span className="text-white flex">
        <h1>Abuja,Nigeria</h1>
        <h1 className="ml-4">+234-702356-645</h1>
      </span>
    </header>
  );
};

export default Header;
