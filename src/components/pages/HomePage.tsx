import Contacts from "./contacts/Contacts";
import Departaments from "./departaments/Departaments";
import Doctors from "./doctors/Doctors";
import Home from "./homi/Home";

const HomePage = () => {
  return (
    <div>
      <Home />
      <Doctors />
      <Departaments />
      <Contacts />
    </div>
  );
};

export default HomePage;
