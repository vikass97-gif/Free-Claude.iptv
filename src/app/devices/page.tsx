import Navbar from "@/components/Navbar";
import DeviceCompatibility from "@/components/DeviceCompatibility";
import Footer from "@/components/Footer";

export const metadata = {
  title: "Supported Devices & Apps | VelarisStream",
  description: "Learn how to install VelarisStream on Firestick, Samsung Smart TV, LG TV, Android, iPhone, Apple TV, and Windows/Mac computers.",
};

export default function DevicesPage() {
  return (
    <main className="relative pt-12">
      <Navbar />
      <div className="pt-16">
        <DeviceCompatibility />
      </div>
      <Footer />
    </main>
  );
}
