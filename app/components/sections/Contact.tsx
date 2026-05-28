import { CONTACT_SECTION_DATA } from "@/app/lib/constants";
import FintechCard from "../ui/FintechCard";

const Contact = () => {
  return (
    <section className="relative py-14 lg:py-20 w-full px-6 md:px-12 lg:px-20 overflow-clip">
      <div className=" mx-auto w-full">
        <FintechCard
          title={CONTACT_SECTION_DATA.title}
          description={CONTACT_SECTION_DATA.description}
          bgText=""
          noLens={true}
          noRounded={true}
          className="!px-0 !mx-0 !max-w-none rounded-none bg-transparent border-0 shadow-none"
        />
      </div>
    </section>
  );
};

export default Contact;
