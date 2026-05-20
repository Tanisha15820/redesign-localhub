import ServicesSection from "../components/ServicesSection";

export default function ServicesPage() {
  return (
    <div style={{ paddingTop: 80 }}> {/* offset for fixed header */}
      <ServicesSection theme="light" />
    </div>
  );
}